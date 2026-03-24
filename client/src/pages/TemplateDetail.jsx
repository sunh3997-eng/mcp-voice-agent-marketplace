import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import KnowledgeUpload from '../components/KnowledgeUpload'
import VoicePreview from '../components/VoicePreview'

const tierColors = {
  starter: 'text-green-400 bg-green-400/10 border-green-400/20',
  professional: 'text-sky-400 bg-sky-400/10 border-sky-400/20',
  enterprise: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
}

export default function TemplateDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [template, setTemplate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [agentName, setAgentName] = useState('')
  const [knowledgeBase, setKnowledgeBase] = useState(null)
  const [deploying, setDeploying] = useState(false)
  const [deployed, setDeployed] = useState(null)

  useEffect(() => {
    fetch(`/api/templates/${id}`)
      .then(r => r.json())
      .then(data => { setTemplate(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleDeploy = async () => {
    setDeploying(true)
    try {
      const res = await fetch('/api/deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateId: id,
          agentName: agentName || template.name + ' 助手',
          knowledgeBaseId: knowledgeBase?.id,
        }),
      })
      const data = await res.json()
      setDeployed(data.deployment)
    } catch (e) {
      console.error(e)
    } finally {
      setDeploying(false)
    }
  }

  if (loading) return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="h-96 rounded-2xl bg-gray-900 animate-pulse" />
    </div>
  )

  if (!template) return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-center text-gray-400">
      模板未找到
    </div>
  )

  if (deployed) return (
    <div className="max-w-2xl mx-auto px-6 py-24 text-center">
      <div className="text-6xl mb-6">🎉</div>
      <h2 className="text-2xl font-bold text-white mb-3">部署成功！</h2>
      <p className="text-gray-400 mb-2">你的语音助手正在启动中...</p>
      <p className="text-xs text-gray-600 font-mono mb-8 break-all">{deployed.endpoint}</p>
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => navigate('/dashboard')}
          className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium transition-colors"
        >
          查看助手列表
        </button>
        <button
          onClick={() => { setDeployed(null); setAgentName('') }}
          className="px-6 py-2.5 rounded-xl border border-gray-700 text-gray-400 hover:text-white transition-colors"
        >
          继续配置
        </button>
      </div>
    </div>
  )

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-white text-sm mb-6 flex items-center gap-1 transition-colors">
        ← 返回市场
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Template Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="text-5xl">{template.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h1 className="text-2xl font-bold text-white">{template.name}</h1>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${tierColors[template.priceTier]}`}>
                    {template.priceTier}
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-2">{template.nameEn}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-yellow-400">★ {template.rating}</span>
                  <span className="text-gray-500">{template.deployCount.toLocaleString()} 次部署</span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-white">¥{template.price}</div>
                <div className="text-xs text-gray-500">/月</div>
              </div>
            </div>
            <p className="text-gray-300">{template.description}</p>
          </div>

          {/* MCP Tools */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="text-sm font-semibold text-white mb-1">MCP 工具集成</h2>
            <p className="text-xs text-gray-500 mb-4">MCP Tools · {template.mcpTools.length} tools</p>
            <div className="grid grid-cols-2 gap-3">
              {template.mcpTools.map(tool => (
                <div key={tool} className="flex items-center gap-3 p-3 rounded-xl bg-gray-800 border border-gray-700">
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                    <span className="text-sky-400 text-xs">⚡</span>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-white">{tool.replace(/_/g, ' ')}</div>
                    <div className="text-xs text-gray-500 font-mono">{tool}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Voice Config */}
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
            <h2 className="text-sm font-semibold text-white mb-4">语音配置 · Voice Config</h2>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'TTS Provider', value: template.voiceConfig.provider },
                { label: 'Voice Style', value: template.voiceConfig.voiceStyle },
                { label: 'Language', value: template.voiceConfig.language },
                { label: 'Speed', value: `${template.voiceConfig.speed}x` },
              ].map(item => (
                <div key={item.label} className="bg-gray-800 rounded-xl p-3">
                  <div className="text-xs text-gray-500 mb-1">{item.label}</div>
                  <div className="text-sm font-medium text-white capitalize">{item.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Deploy Panel */}
        <div className="space-y-4">
          {/* Voice Preview */}
          <VoicePreview template={template} />

          {/* Knowledge Base */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <h3 className="text-sm font-semibold text-white mb-1">知识库接入</h3>
            <p className="text-xs text-gray-500 mb-3">Knowledge Base (可选)</p>
            <KnowledgeUpload onUpload={setKnowledgeBase} />
          </div>

          {/* Deploy */}
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <h3 className="text-sm font-semibold text-white mb-3">部署配置</h3>
            <div className="mb-3">
              <label className="text-xs text-gray-500 block mb-1.5">助手名称</label>
              <input
                type="text"
                value={agentName}
                onChange={e => setAgentName(e.target.value)}
                placeholder={`${template.name} 助手`}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-sky-500"
              />
            </div>

            {knowledgeBase && (
              <div className="mb-3 p-2 rounded-lg bg-green-500/5 border border-green-500/20 text-xs text-green-400">
                ✓ 已关联知识库: {knowledgeBase.name}
              </div>
            )}

            <button
              onClick={handleDeploy}
              disabled={deploying}
              className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                deploying
                  ? 'bg-gray-800 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-lg shadow-sky-500/20'
              }`}
            >
              {deploying ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-gray-600 border-t-white rounded-full animate-spin" />
                  部署中...
                </span>
              ) : '🚀 一键部署'}
            </button>
            <p className="text-xs text-gray-600 text-center mt-2">通常在30秒内完成部署</p>
          </div>
        </div>
      </div>
    </div>
  )
}
