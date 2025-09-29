

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;
const { getChatbotResponse } = require('./chatbot');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello from Express backend!');
});

// Chatbot endpoint
app.post('/chat', async (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }
  try {
    const response = await getChatbotResponse(message);
    res.json({ response });
  } catch (err) {
    res.status(500).json({ error: 'Chatbot error', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
