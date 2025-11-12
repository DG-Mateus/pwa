import express from 'express';
import { enviarPush } from '../services/push.js';

const router = express.Router();

router.post('/enviar', async (req, res) => {
  const { title, message, subscription } = req.body;
  await enviarPush(subscription, title, message);
  res.json({ ok: true });
});

export default router;
