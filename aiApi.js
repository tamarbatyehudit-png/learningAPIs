import fetch from 'node-fetch';
import 'dotenv/config';

const aiApi = async (messages) => {
  // We use process.env to safely pull your key from the .env file
  const apiKey = process.env.NVIDIA_API_KEY;

  const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "meta/llama-3.3-70b-instruct",
      messages,
      temperature: 0.2,
      top_p: 0.7,
      max_tokens: 1024,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`NVIDIA NIM error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  
  // This returns just the text string of the AI's answer
  return data.choices[0].message.content;
};

export default aiApi;