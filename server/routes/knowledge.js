import express from 'express';
import { randomUUID } from 'crypto';

const router = express.Router();

const knowledgeBases = [];

router.post('/upload', (req, res) => {
  const { name, content, type } = req.body;

  const kb = {
    id: randomUUID(),
    name: name || 'Knowledge Base',
    type: type || 'text',
    size: content ? content.length : 0,
    chunks: Math.floor(Math.random() * 200) + 50,
    status: 'processing',
    createdAt: new Date().toISOString(),
  };

  knowledgeBases.push(kb);

  setTimeout(() => {
    const k = knowledgeBases.find(k => k.id === kb.id);
    if (k) k.status = 'ready';
  }, 2000);

  res.json({ success: true, knowledgeBase: kb });
});

router.get('/', (req, res) => {
  res.json(knowledgeBases);
});

export default router;
