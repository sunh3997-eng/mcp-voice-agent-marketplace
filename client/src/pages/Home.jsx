import { useState, useEffect } from 'react'
import TemplateCard from '../components/TemplateCard'

const industries = [
  { key: 'all', label: '全部', emoji: '🌐' },
  { key: 'retail', label: '零售', emoji: '🛍️' },
  { key: 'education', label: '教育', emoji: '📚' },
  { key: 'healthcare', label: '医疗', emoji: '💚' },
  { key: 'food', label: '餐饮', emoji: '🍜' },
  { key: 'realestate', label: '房产', emoji: '🏠' },
  { key: 'fitness', label: '健康', emoji: '💪' },
]

export default function Home() {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedIndustry, setSelectedIndustry] = useState('all')

  useEffect(() => {
    fetch(`/api/templates${selectedIndustry !== 'all' ? `?industry=${selectedIndustry}` : ''}`)
      .then(r => r.json())
      .then(data => { setTemplates(data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [selectedIndustry])

  return (
    <div>
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-950 via-gray-950 to-blue-950" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(14,165,233,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(99,102,241,0.1) 0%, transparent 50%)'
        }} />

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            MCP Protocol Powered · 6 Agent Templates
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            AI语音助手
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-500">
              一键部署上线
            </span>
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            从模板市场挑选语音AI助手模板，接入知识库，一键部署。
            <br />
            <span className="text-gray-500">基于 MCP 协议构建，支持无缝工具集成。</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="#templates" className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium transition-colors">
              浏览模板
            </a>
            <a href="/dashboard" className="px-6 py-3 rounded-xl border border-gray-700 hover:border-gray-500 text-gray-300 hover:text-white font-medium transition-colors">
              我的助手 →
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { label: '模板数量', value: '6+' },
              { label: '已部署', value: '6,439' },
              { label: '平均评分', value: '4.8★' },
            ].map(stat => (
              <div key={stat.label}>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Template Gallery */}
      <div id="templates" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-white">模板市场</h2>
            <p className="text-gray-500 text-sm mt-1">Agent Templates</p>
          </div>
        </div>

        {/* Industry Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {industries.map(ind => (
            <button
              key={ind.key}
              onClick={() => setSelectedIndustry(ind.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                selectedIndustry === ind.key
                  ? 'bg-sky-500 text-white'
                  : 'bg-gray-900 border border-gray-800 text-gray-400 hover:border-gray-600 hover:text-white'
              }`}
            >
              <span>{ind.emoji}</span>
              <span>{ind.label}</span>
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-72 rounded-2xl bg-gray-900 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map(t => <TemplateCard key={t.id} template={t} />)}
          </div>
        )}

        {!loading && templates.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            该分类暂无模板
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-900 py-8 text-center text-gray-600 text-sm">
        <p>MCP Voice Agent Marketplace · Built with Claude AI</p>
      </footer>
    </div>
  )
}
