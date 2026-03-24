import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

const statusConfig = {
  active: { label: '运行中', color: 'text-green-400', dot: 'bg-green-400', bg: 'bg-green-400/10 border-green-400/20' },
  deploying: { label: '部署中', color: 'text-yellow-400', dot: 'bg-yellow-400 animate-pulse', bg: 'bg-yellow-400/10 border-yellow-400/20' },
  stopped: { label: '已停止', color: 'text-gray-400', dot: 'bg-gray-600', bg: 'bg-gray-800 border-gray-700' },
}

// Mock data for demo
const mockDeployments = [
  {
    id: 'demo-1',
    templateId: 'cs-001',
    agentName: '零售客服助手',
    status: 'active',
    endpoint: 'wss://voice.mcpmarket.ai/agent/demo-1',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    calls: 1247,
    avgDuration: '2:34',
  },
  {
    id: 'demo-2',
    templateId: 'edu-001',
    agentName: '数学辅导助手',
    status: 'active',
    endpoint: 'wss://voice.mcpmarket.ai/agent/demo-2',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    calls: 89,
    avgDuration: '8:12',
  },
  {
    id: 'demo-3',
    templateId: 'rst-001',
    agentName: '外卖订餐机器人',
    status: 'deploying',
    endpoint: 'wss://voice.mcpmarket.ai/agent/demo-3',
    createdAt: new Date(Date.now() - 300000).toISOString(),
    calls: 0,
    avgDuration: '—',
  },
]

export default function Dashboard() {
  const [deployments, setDeployments] = useState(mockDeployments)
  const [apiDeployments, setApiDeployments] = useState([])

  useEffect(() => {
    fetch('/api/deploy')
      .then(r => r.json())
      .then(data => setApiDeployments(data))
      .catch(() => {})
  }, [])

  const allDeployments = [...deployments, ...apiDeployments.map(d => ({
    ...d,
    calls: 0,
    avgDuration: '—',
  }))]

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">我的语音助手</h1>
          <p className="text-gray-500 text-sm mt-1">My Deployed Agents</p>
        </div>
        <Link
          to="/"
          className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium transition-colors"
        >
          + 添加助手
        </Link>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: '助手总数', value: allDeployments.length, icon: '🤖' },
          { label: '运行中', value: allDeployments.filter(d => d.status === 'active').length, icon: '✅' },
          { label: '总通话次数', value: '1,336', icon: '📞' },
          { label: '本月费用', value: '¥447', icon: '💰' },
        ].map(stat => (
          <div key={stat.label} className="rounded-xl border border-gray-800 bg-gray-900 p-4">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Agents Table */}
      <div className="rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-800">
          <h2 className="text-sm font-semibold text-white">助手列表</h2>
        </div>

        <div className="divide-y divide-gray-800">
          {allDeployments.map(deployment => {
            const status = statusConfig[deployment.status] || statusConfig.stopped
            return (
              <div key={deployment.id} className="px-6 py-4 hover:bg-gray-800/50 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <h3 className="text-sm font-medium text-white truncate">{deployment.agentName}</h3>
                      <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full border ${status.bg} ${status.color}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                        {status.label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 font-mono mt-0.5 truncate">{deployment.endpoint}</p>
                  </div>

                  <div className="hidden md:flex items-center gap-8 text-center">
                    <div>
                      <div className="text-sm font-medium text-white">{deployment.calls.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">通话次数</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">{deployment.avgDuration}</div>
                      <div className="text-xs text-gray-500">平均时长</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-white">
                        {new Date(deployment.createdAt).toLocaleDateString('zh-CN')}
                      </div>
                      <div className="text-xs text-gray-500">创建时间</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1.5 rounded-lg text-xs text-gray-400 hover:text-white border border-gray-700 hover:border-gray-500 transition-colors">
                      配置
                    </button>
                    <button className="px-3 py-1.5 rounded-lg text-xs text-sky-400 hover:text-sky-300 border border-sky-500/30 hover:border-sky-500/50 transition-colors">
                      测试
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
