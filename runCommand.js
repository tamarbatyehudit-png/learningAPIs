import { exec } from "node:child_process";

const workspaceDir = process.cwd();

function extractCommand(response) {
  const start = response.indexOf("```");
  if (start < 0) return "";
  let block = response.slice(start + 3);
  const separator = block.search(/[\n ]/);
  if (separator >= 0) block = block.slice(separator + 1);
  const end = block.indexOf("```");
  if (end < 0) return "";
  return block.slice(0, end).trim();
}

const runCommand = (response) => {
  const command = extractCommand(response);
  if (!command) return Promise.resolve(null);

  return new Promise((resolve) => {
    // shell: true is the "magic" for Windows
    exec(command, { cwd: workspaceDir, shell: true }, (error, stdout, stderr) => {
      resolve({
        command,
        commandOutput: stdout || stderr || error?.message
      });
    });
  });
};

export default runCommand;