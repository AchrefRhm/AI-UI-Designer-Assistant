import { LayoutBlock } from '../types/design';
import { GripVertical, Trash2, Edit3 } from 'lucide-react';

interface PreviewPanelProps {
  blocks: LayoutBlock[];
  onBlockEdit: (blockId: string, newContent: string) => void;
  onBlockDelete: (blockId: string) => void;
  onBlockReorder: (dragIndex: number, hoverIndex: number) => void;
}

export function PreviewPanel({ blocks, onBlockEdit, onBlockDelete }: PreviewPanelProps) {
  const getBlockIcon = (type: string) => {
    const icons: Record<string, string> = {
      header: '🎯',
      hero: '🚀',
      features: '⭐',
      cta: '🎪',
      footer: '📋',
      grid: '🎨',
      sidebar: '📱',
      card: '🎴'
    };
    return icons[type] || '📦';
  };

  const getBlockColor = (type: string) => {
    const colors: Record<string, string> = {
      header: 'from-blue-500 to-blue-600',
      hero: 'from-purple-500 to-pink-600',
      features: 'from-green-500 to-emerald-600',
      cta: 'from-orange-500 to-red-600',
      footer: 'from-gray-600 to-gray-700',
      grid: 'from-cyan-500 to-blue-600',
      sidebar: 'from-indigo-500 to-purple-600',
      card: 'from-pink-500 to-rose-600'
    };
    return colors[type] || 'from-gray-500 to-gray-600';
  };

  if (blocks.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100 h-full flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl">🎨</div>
          <h3 className="text-xl font-semibold text-gray-700">No Design Yet</h3>
          <p className="text-gray-500">Generate a design to see the preview here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 space-y-4 max-h-[800px] overflow-y-auto custom-scrollbar">
      <div className="sticky top-0 bg-white pb-4 border-b border-gray-200 mb-2 z-10">
        <h2 className="text-2xl font-bold text-gray-900">Layout Preview</h2>
        <p className="text-sm text-gray-500">Drag blocks to reorder, click to edit</p>
      </div>

      {blocks.map((block, index) => (
        <div
          key={block.id}
          className="group relative bg-gradient-to-br from-gray-50 to-white border-2 border-gray-200 rounded-xl p-4 hover:border-blue-400 transition-all duration-300 hover:shadow-lg animate-fadeIn"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className="flex items-start space-x-3">
            <div className="flex-shrink-0">
              <div className={`w-12 h-12 bg-gradient-to-br ${getBlockColor(block.type)} rounded-lg flex items-center justify-center text-2xl shadow-lg transform group-hover:scale-110 transition-transform duration-200`}>
                {getBlockIcon(block.type)}
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-gray-900 capitalize">{block.type}</h3>
                <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                    title="Reorder"
                  >
                    <GripVertical className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      const newContent = prompt('Edit block content:', block.content);
                      if (newContent) onBlockEdit(block.id, newContent);
                    }}
                    className="p-2 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors duration-200"
                    title="Edit"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => onBlockDelete(block.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">{block.content}</p>
              <div className="mt-3 flex items-center space-x-2">
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                  Position {block.position + 1}
                </span>
                {block.editable && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                    Editable
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
