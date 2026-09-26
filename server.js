import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import contactHandler from './api/contact.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// API route for contact
app.post('/api/contact', async (req, res) => {
  await contactHandler(req, res);
});

// Serve production static files if dist exists
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));

app.get('{*path}', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[DEBANJAN_PORTFOLIO] Server listening on http://localhost:${PORT}`);
});
