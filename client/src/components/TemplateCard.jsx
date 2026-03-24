import { Link } from 'react-router-dom'

const tierColors = {
  starter: 'text-green-400 bg-green-400/10 border-green-400/20',
  professional: 'text-sky-400 bg-sky-400/10 border-sky-400/20',
  enterprise: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
}

const tierLabels = {
  starter: 'Starter',
  professional: 'Pro',
  enterprise: 'Enterprise',
}

export default function TemplateCard({ template }) {
  return (
    <Link to={`/templates/${template.id}`} className="group block">
      <div className="h-full rounded-2xl border border-gray-800 bg-gray-900 p-6 hover:border-gray-600 hover:bg-gray-800/80 transition-all duration-200 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5">
        <div className="flex items-start justify-between mb-4">
          <div className="text-4xl">{template.icon}</div>
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${tierColors[template.priceTier]}`}>
            {tierLabels[template.priceTier]}
          </span>
        </div>

        <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-sky-400 transition-colors">
          {template.name}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{template.nameEn}</p>
        <p className="text-sm text-gray-400 line-clamp-2 mb-4">{template.description}</p>

        <div className="flex flex-wrap gap-1 mb-4">
          {template.mcpTools.slice(0, 3).map(tool => (
            <span key={tool} className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-400 border border-gray-700">
              {tool.replace(/_/g, ' ')}
            </span>
          ))}
          {template.mcpTools.length > 3 && (
            <span className="text-xs px-2 py-0.5 rounded-md bg-gray-800 text-gray-500">
              +{template.mcpTools.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-gray-800">
          <div className="flex items-center gap-1">
            <span className="text-yellow-400 text-sm">★</span>
            <span className="text-sm font-medium text-white">{template.rating}</span>
            <span className="text-xs text-gray-500 ml-1">({template.deployCount.toLocaleString()})</span>
          </div>
          <span className="text-lg font-bold text-white">
            ¥{template.price}<span className="text-xs font-normal text-gray-500">/月</span>
          </span>
        </div>
      </div>
    </Link>
  )
}
