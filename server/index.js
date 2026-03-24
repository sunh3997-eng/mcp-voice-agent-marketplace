import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import templatesRouter from './routes/templates.js';
import deployRouter from './routes/deploy.js';
import knowledgeRouter from './routes/knowledge.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/templates', templatesRouter);
app.use('/api/deploy', deployRouter);
app.use('/api/knowledge', knowledgeRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`MCP Voice Agent Marketplace API running on port ${PORT}`);
});
