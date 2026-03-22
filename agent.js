import React, { useState } from 'react';

const NvidiaChat = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const apiKey = process.env.REACT_APP_NVIDIA_API_KEY;
  const invokeUrl = "https://integrate.api.nvidia.com/v1/chat/completions";

  const handleChat = async () => {
    setLoading(true);
    try {
      const res = await fetch(invokeUrl, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta/llama-3.3-70b-instruct",
          messages: [{ role: "user", content: input }],
          temperature: 0.2,
          top_p: 0.7,
          max_tokens: 1024,
        }),
      });

      const data = await res.json();
      setResponse(data.choices[0].message.content);
    } catch (error) {
      console.error("Error calling NVIDIA API:", error);
      setResponse("Failed to get a response. Check your console and API key.");
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>AI Assistant</h2>
      <textarea 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Ask me something..."
        rows="4"
        cols="50"
      />
      <br />
      <button onClick={handleChat} disabled={loading}>
        {loading ? "Thinking..." : "Send to Agent"}
      </button>
      <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
        <strong>Response:</strong> {response}
      </div>
    </div>
  );
};

export default NvidiaChat;