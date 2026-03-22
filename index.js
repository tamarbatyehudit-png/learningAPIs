import aiApi from './aiApi.js';
import runCommand from './runCommand.js';

const prompt = `
You are a helpful assistant.
You can run commands to do everything you need. Every command that you want executed must be the only content inside a fenced code block.
Never install packages. always use .sh scripts! 
The first thing you need to do is run 'ls' to see all the available files and scripts you already have.
When you need a command to run, reply with a short explanation and then a fenced code block containing exactly one shell command.
When you have the final answer, reply without a fenced code block.

**NEW TOOLS YOU CAN USE:**

WEATHER: Get real weather data for any city:
curl wttr.in/London?format=3

JAVASCRIPT: Create and run JS script:
echo 'console.log("Hello!");' > script.js && node script.js

**Examples:**

**WEATHER:** curl wttr.in/Tel+Aviv?format=3
**JAVASCRIPT:** echo console.log(25 * 4 + 10) > calc.js && node calc.js

`;

const task = `
What's the weather in Tel Aviv? Use the weather tool. Then calculate 25 * 4 + 10 using the JavaScript tool. Give me both answers.
`;

const agent = async () => {
  // We initialize the conversation with your system prompt and the task
  let messages = [
    { role: "system", content: prompt },
    { role: "user", content: task }
  ];

  // This loop allows the agent to take up to 10 steps to finish the task
  for (let iteration = 0; iteration < 10; iteration++) {
    console.log(`\n--- STEP ${iteration + 1} ---`);

    try {
      // 1. Ask the AI what to do next
      const response = await aiApi(messages);
      console.log("AGENT:", response);

      // 2. Add the AI's response to the history so it remembers what it said
      messages.push({ role: "assistant", content: response });

      // 3. Try to extract and run a command from the AI's response
      const result = await runCommand(response);

      // 4. Check if a command was actually found and executed
      if (result && result.commandOutput) {
        console.log("TERMINAL OUTPUT:\n", result.commandOutput);

        // Feed the terminal output back to the AI as a 'system' or 'user' message
        messages.push({ 
          role: "system", 
          content: `Command output:\n${result.commandOutput}` 
        });
      } else {
        // If runCommand returns null, it means the AI didn't provide a code block
        // This usually means the AI is finished or just talking.
        console.log("\n[Agent has finished the task or provided a final answer.]");
        break; 
      }
    } catch (error) {
      console.error("ERROR IN AGENT LOOP:", error.message);
      break;
    }
  }
};

agent();
