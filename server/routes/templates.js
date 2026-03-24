import express from 'express';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const router = express.Router();

const getTemplates = () => {
  const data = readFileSync(join(__dirname, '../data/templates.json'), 'utf-8');
  return JSON.parse(data);
};

router.get('/', (req, res) => {
  const templates = getTemplates();
  const { industry } = req.query;
  if (industry && industry !== 'all') {
    return res.json(templates.filter(t => t.industry === industry));
  }
  res.json(templates);
});

router.get('/:id', (req, res) => {
  const templates = getTemplates();
  const template = templates.find(t => t.id === req.params.id);
  if (!template) return res.status(404).json({ error: 'Template not found' });
  res.json(template);
});

export default router;
