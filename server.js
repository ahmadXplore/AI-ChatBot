import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import MistralClient from '@mistralai/mistralai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

const mistralClient = new MistralClient(process.env.MISTRAL_API_KEY);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/chat', async (req, res) => {
  const { message } = req.body;

  try {
    const chatResponse = await mistralClient.chat({
      model: 'mistral-small-latest', // or another Mistral model like 'mistral-tiny', 'mistral-medium'
      messages: [
        {
          role: 'system',
          content: 'You are a helpful AI assistant. Provide concise and relevant answers to user questions. Do not output code unless explicitly asked to generate code.'
        },
        {
          role: 'user',
          content: message
        }
      ],
    });
    res.json({
      reply: chatResponse.choices[0].message.content
    });
  } catch (error) {
    console.error('Mistral API Error:', error);
    res.status(500).json({
      error: 'Failed to get response from Mistral',
      details: error.message, // Add error details
    });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
