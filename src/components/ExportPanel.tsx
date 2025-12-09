import { Design } from '../types/design';
import { Download, Code, FileJson, Share2 } from 'lucide-react';
import { useState } from 'react';

interface ExportPanelProps {
  design: Design | null;
  onSave: () => void;
}

export function ExportPanel({ design, onSave }: ExportPanelProps) {
  const [showCode, setShowCode] = useState(false);
  const [exportFormat, setExportFormat] = useState<'json' | 'react'>('json');

  if (!design) {
    return null;
  }

  const generateReactCode = () => {
    const componentMap: Record<string, string> = {
      header: '<header className="bg-white shadow-md"><nav>Navigation</nav></header>',
      hero: '<section className="py-20 text-center"><h1>Hero Title</h1><p>Subtitle</p><button>CTA</button></section>',
      features: '<section className="grid grid-cols-3 gap-6"><div>Feature 1</div><div>Feature 2</div><div>Feature 3</div></section>',
      cta: '<section className="py-16 text-center bg-blue-600 text-white"><h2>Call to Action</h2><button>Get Started</button></section>',
      footer: '<footer className="bg-gray-800 text-white py-8"><p>Footer content</p></footer>',
      grid: '<section className="grid grid-cols-2 md:grid-cols-4 gap-4">Grid items</section>',
      sidebar: '<div className="flex"><aside className="w-64">Sidebar</aside><main className="flex-1">Content</main></div>',
      card: '<div className="bg-white rounded-lg shadow p-6">Card content</div>'
    };

    let code = `import React from 'react';\n\n`;
    code += `// Color Palette\nconst colors = ${JSON.stringify(design.color_palette, null, 2)};\n\n`;
    code += `function App() {\n  return (\n    <div>\n`;

    design.layout.forEach(block => {
      code += `      ${componentMap[block.type] || '<div>Block</div>'}\n`;
    });

    code += `    </div>\n  );\n}\n\nexport default App;`;
    return code;
  };

  const exportJSON = () => {
    const json = JSON.stringify(design, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${design.title.toLowerCase().replace(/\s+/g, '-')}-design.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportReact = () => {
    const code = generateReactCode();
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${design.title.toLowerCase().replace(/\s+/g, '-')}-app.jsx`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg">
          <Share2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Export & Share</h2>
          <p className="text-sm text-gray-500">Download your design structure</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={exportJSON}
            className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <FileJson className="w-5 h-5" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={exportReact}
            className="flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Code className="w-5 h-5" />
            <span>Export React</span>
          </button>
        </div>

        <button
          onClick={onSave}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
        >
          <Download className="w-5 h-5" />
          <span>Save to Database</span>
        </button>

        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={() => setShowCode(!showCode)}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2"
          >
            <Code className="w-4 h-4" />
            <span>{showCode ? 'Hide' : 'Preview'} React Code</span>
          </button>

          {showCode && (
            <div className="mt-4 animate-fadeIn">
              <div className="bg-gray-900 rounded-xl p-4 overflow-x-auto">
                <pre className="text-xs text-green-400 font-mono">
                  {generateReactCode()}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
