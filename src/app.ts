// src/app.ts

import express from 'express';

const app = express();

app.use(express.json());

//contenu d'exemple
app.get('/', (_req, res) => {
  res.send('Hello TypeScript + Express!');
});

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

// Nouvelles routes ici

export default app;
