import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';

interface InputSectionProps {
  onGenerate: (description: string, title: string) => void;
  isLoading: boolean;
}

export function InputSection({ onGenerate, isLoading }: InputSectionProps) {
  const [description, setDescription] = useState('');
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description.trim()) {
      onGenerate(description, title || 'Untitled Design');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-shadow duration-300">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-lg">
          <Wand2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Describe Your Vision</h2>
          <p className="text-sm text-gray-500">Let AI transform your idea into a stunning UI design</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Project Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Modern SaaS Dashboard"
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            App Description
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your app in detail... (e.g., A modern e-commerce platform with product showcase, shopping cart, and user reviews)"
            rows={6}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200 resize-none"
            required
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !description.trim()}
          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Generating Design...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              <span>Generate UI Design</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-100">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">Try these examples:</h3>
        <div className="space-y-2 text-sm text-gray-600">
          <button
            type="button"
            onClick={() => setDescription('A modern fitness tracking app with workout logs, progress charts, and social features')}
            className="block w-full text-left px-3 py-2 hover:bg-white rounded-lg transition-colors duration-200"
          >
            Fitness Tracking App
          </button>
          <button
            type="button"
            onClick={() => setDescription('An eco-friendly e-commerce store selling sustainable products with green color theme')}
            className="block w-full text-left px-3 py-2 hover:bg-white rounded-lg transition-colors duration-200"
          >
            Eco E-commerce Platform
          </button>
          <button
            type="button"
            onClick={() => setDescription('A creative portfolio website for a photographer with image gallery and contact form')}
            className="block w-full text-left px-3 py-2 hover:bg-white rounded-lg transition-colors duration-200"
          >
            Photography Portfolio
          </button>
        </div>
      </div>
    </div>
  );
}
