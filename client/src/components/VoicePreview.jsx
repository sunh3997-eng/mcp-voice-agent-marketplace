import { useState } from 'react'

export default function VoicePreview({ template }) {
  const [state, setState] = useState('idle') // idle | connecting | active | ended

  const handleToggle = () => {
    if (state === 'idle') {
      setState('connecting')
      setTimeout(() => setState('active'), 1500)
    } else if (state === 'active') {
      setState('ended')
      setTimeout(() => setState('idle'), 2000)
    }
  }

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-sm font-medium text-white">语音预览</h3>
          <p className="text-xs text-gray-500 mt-0.5">
            {template.voiceConfig.provider} · {template.voiceConfig.voiceStyle}
          </p>
        </div>
        <div className={`px-2 py-0.5 rounded-full text-xs font-medium ${
          state === 'active'
            ? 'bg-green-500/10 text-green-400 border border-green-500/30'
            : state === 'connecting'
            ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/30'
            : 'bg-gray-800 text-gray-500'
        }`}>
          {state === 'active' ? '● 通话中' : state === 'connecting' ? '连接中...' : state === 'ended' ? '已结束' : 'WebRTC Ready'}
        </div>
      </div>

      {/* Voice Visualizer */}
      <div className="flex items-center justify-center gap-1 h-16 mb-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className={`w-1.5 rounded-full transition-all duration-150 ${
              state === 'active'
                ? 'bg-sky-400'
                : 'bg-gray-700'
            }`}
            style={{
              height: state === 'active'
                ? `${Math.random() * 48 + 8}px`
                : '8px',
              animationDelay: `${i * 50}ms`,
            }}
          />
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={handleToggle}
          disabled={state === 'connecting' || state === 'ended'}
          className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
            state === 'active'
              ? 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30'
              : state === 'idle'
              ? 'bg-sky-500 text-white hover:bg-sky-400'
              : 'bg-gray-800 text-gray-500 cursor-not-allowed'
          }`}
        >
          {state === 'idle' ? '🎙️ 开始语音测试' : state === 'connecting' ? '连接中...' : state === 'active' ? '⏹ 结束通话' : '已结束'}
        </button>

        <div className="text-xs text-gray-600 text-center">
          <div>WebRTC</div>
          <div>Stub</div>
        </div>
      </div>

      <p className="text-xs text-gray-600 text-center mt-3">
        * 演示模式，实际部署后连接真实语音模型
      </p>
    </div>
  )
}
