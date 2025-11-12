import express from 'express';
import { supabase } from '../services/supabase.js';
import { gerarQRCode } from '../services/qrcode.js';

const router = express.Router();

router.post('/entrar', async (req, res) => {
  const { nome, sobrenome } = req.body;
  const { data: total } = await supabase.from('usuarios').select('*');
  const numero = (total?.length || 0) + 1;

  const { data, error } = await supabase.from('usuarios').insert([
    { nome, sobrenome, status: 'aguardando', ticket: numero }
  ]).select().single();

  if (error) return res.status(400).json({ error });
  res.json({ ticket: data.ticket, posicao: numero });
});

router.get('/qrcode', async (req, res) => {
  const qr = await gerarQRCode(process.env.BASE_URL);
  res.json({ qr });
});

export default router;
