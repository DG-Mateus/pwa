import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import filaRoutes from './routes/fila.js';
import notificacoesRoutes from './routes/notificacoes.js';

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/fila', filaRoutes);
app.use('/api/notificacoes', notificacoesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 FilaFácil rodando na porta ${PORT}`));
