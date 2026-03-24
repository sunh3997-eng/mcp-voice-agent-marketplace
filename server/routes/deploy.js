import express from 'express';
import { randomUUID } from 'crypto';

const router = express.Router();

// In-memory store for demo
const deployments = [];

router.post('/', (req, res) => {
  const { templateId, agentName, knowledgeBaseId } = req.body;

  if (!templateId) {
    return res.status(400).json({ error: 'templateId is required' });
  }

  const deployment = {
    id: randomUUID(),
    templateId,
    agentName: agentName || `Agent-${Date.now()}`,
    knowledgeBaseId: knowledgeBaseId || null,
    status: 'deploying',
    endpoint: `wss://voice.mcpmarket.ai/agent/${randomUUID()}`,
    createdAt: new Date().toISOString(),
  };

  deployments.push(deployment);

  // Simulate async deployment
  setTimeout(() => {
    const d = deployments.find(d => d.id === deployment.id);
    if (d) d.status = 'active';
  }, 3000);

  res.json({ success: true, deployment });
});

router.get('/', (req, res) => {
  res.json(deployments);
});

router.get('/:id', (req, res) => {
  const deployment = deployments.find(d => d.id === req.params.id);
  if (!deployment) return res.status(404).json({ error: 'Deployment not found' });
  res.json(deployment);
});

export default router;
