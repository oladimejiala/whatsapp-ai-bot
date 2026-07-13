// ai.js
const axios = require('axios');
require('dotenv').config();

async function getAIResponse(userMessage) {
  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You are a helpful WhatsApp assistant. Keep replies concise.' },
          { role: 'user', content: userMessage }
        ]
      },
      { headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}` } }
    );
    return response.data.choices[0].message.content;
  } catch (err) {
    console.error(err.response?.data || err.message);
    return "Sorry, I hit an error processing that.";
  }
}

module.exports = { getAIResponse };