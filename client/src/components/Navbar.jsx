import { Link, useLocation } from 'react-router-dom'

export default function Navbar() {
  const location = useLocation()

  return (
    <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-sm font-bold">
            M
          </div>
          <span className="font-semibold text-white">MCP Voice Market</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm transition-colors ${location.pathname === '/' ? 'text-sky-400' : 'text-gray-400 hover:text-white'}`}
          >
            模板市场
          </Link>
          <Link
            to="/dashboard"
            className={`text-sm transition-colors ${location.pathname === '/dashboard' ? 'text-sky-400' : 'text-gray-400 hover:text-white'}`}
          >
            我的助手
          </Link>
          <button className="px-4 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-sm font-medium transition-colors">
            登录
          </button>
        </div>
      </div>
    </nav>
  )
}
