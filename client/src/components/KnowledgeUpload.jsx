import { useState } from 'react'

export default function KnowledgeUpload({ onUpload }) {
  const [dragging, setDragging] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploaded, setUploaded] = useState(null)

  const handleUpload = async (fileName) => {
    setUploading(true)
    try {
      const res = await fetch('/api/knowledge/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fileName, type: 'document' }),
      })
      const data = await res.json()
      setUploaded(data.knowledgeBase)
      if (onUpload) onUpload(data.knowledgeBase)
    } catch (e) {
      console.error(e)
    } finally {
      setUploading(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleUpload(file.name)
  }

  const handleFileInput = (e) => {
    const file = e.target.files[0]
    if (file) handleUpload(file.name)
  }

  if (uploaded) {
    return (
      <div className="rounded-xl border border-green-500/30 bg-green-500/5 p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
            <span className="text-green-400">✓</span>
          </div>
          <div>
            <p className="text-sm font-medium text-white">{uploaded.name}</p>
            <p className="text-xs text-gray-400">
              {uploaded.chunks} chunks · {uploaded.status === 'ready' ? '已就绪' : '处理中...'}
            </p>
          </div>
          <button
            onClick={() => setUploaded(null)}
            className="ml-auto text-xs text-gray-500 hover:text-gray-300"
          >
            更换
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`rounded-xl border-2 border-dashed p-8 text-center transition-colors cursor-pointer ${
        dragging
          ? 'border-sky-500 bg-sky-500/5'
          : 'border-gray-700 hover:border-gray-600'
      }`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => document.getElementById('kb-file-input').click()}
    >
      <input
        id="kb-file-input"
        type="file"
        className="hidden"
        accept=".pdf,.txt,.docx,.md"
        onChange={handleFileInput}
      />
      {uploading ? (
        <div className="flex flex-col items-center gap-2">
          <div className="w-8 h-8 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-400">上传中...</p>
        </div>
      ) : (
        <>
          <div className="text-3xl mb-3">📄</div>
          <p className="text-sm font-medium text-white mb-1">拖拽文件或点击上传</p>
          <p className="text-xs text-gray-500">支持 PDF, TXT, DOCX, Markdown</p>
        </>
      )}
    </div>
  )
}
