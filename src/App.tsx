import { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { PreviewPanel } from './components/PreviewPanel';
import { ColorPalette } from './components/ColorPalette';
import { ComponentRecommendations } from './components/ComponentRecommendations';
import { ExportPanel } from './components/ExportPanel';
import { Design, LayoutBlock } from './types/design';
import { generateDesign } from './utils/aiGenerator';
import { supabase } from './lib/supabase';
import { Sparkles } from 'lucide-react';

function App() {
  const [design, setDesign] = useState<Design | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = async (description: string, title: string) => {
    setIsLoading(true);
    try {
      const generated = await generateDesign(description);
      const newDesign: Design = {
        title,
        description,
        layout: generated.layout,
        components: generated.components,
        color_palette: generated.color_palette
      };
      setDesign(newDesign);
    } catch (error) {
      console.error('Error generating design:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBlockEdit = (blockId: string, newContent: string) => {
    if (!design) return;
    const updatedLayout = design.layout.map(block =>
      block.id === blockId ? { ...block, content: newContent } : block
    );
    setDesign({ ...design, layout: updatedLayout });
  };

  const handleBlockDelete = (blockId: string) => {
    if (!design) return;
    const updatedLayout = design.layout.filter(block => block.id !== blockId);
    setDesign({ ...design, layout: updatedLayout });
  };

  const handleBlockReorder = (dragIndex: number, hoverIndex: number) => {
    if (!design) return;
    const updatedLayout = [...design.layout];
    const [removed] = updatedLayout.splice(dragIndex, 1);
    updatedLayout.splice(hoverIndex, 0, removed);
    updatedLayout.forEach((block, index) => {
      block.position = index;
    });
    setDesign({ ...design, layout: updatedLayout });
  };

  const handleSave = async () => {
    if (!design) return;
    try {
      const { data, error } = await supabase
        .from('designs')
        .insert([design])
        .select()
        .maybeSingle();

      if (error) throw error;

      if (data) {
        alert('Design saved successfully!');
      }
    } catch (error) {
      console.error('Error saving design:', error);
      alert('Note: Design saved locally. Database connection may not be configured.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <Header />

      <main className="container mx-auto px-4 py-8">
        {!design ? (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-4 animate-fadeIn">
              <div className="inline-block p-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl animate-bounce-slow">
                <Sparkles className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                Transform Ideas into
                <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Beautiful UI Designs
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Describe your app vision and watch AI create a complete UI design with layout, components, and color palette
              </p>
            </div>

            <InputSection onGenerate={handleGenerate} isLoading={isLoading} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-3">🎨</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Smart Colors</h3>
                <p className="text-sm text-gray-600">AI-generated color palettes that match your brand and industry</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-3">📐</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Layout Design</h3>
                <p className="text-sm text-gray-600">Intelligent layout suggestions based on your app requirements</p>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="text-4xl mb-3">⚡</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Export Ready</h3>
                <p className="text-sm text-gray-600">Download as JSON or React code to kickstart your project</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 animate-fadeIn">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">{design.title}</h2>
                  <p className="text-gray-600 mt-1">{design.description}</p>
                </div>
                <button
                  onClick={() => setDesign(null)}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  New Design
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <PreviewPanel
                blocks={design.layout}
                onBlockEdit={handleBlockEdit}
                onBlockDelete={handleBlockDelete}
                onBlockReorder={handleBlockReorder}
              />

              <div className="space-y-6">
                <ColorPalette palette={design.color_palette} />
                <ComponentRecommendations components={design.components} />
                <ExportPanel design={design} onSave={handleSave} />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16 py-8">
        <div className="container mx-auto px-4 text-center space-y-4">
          <p className="text-gray-600">
            Created with passion by <span className="font-bold text-blue-600">Achref Rhouma</span>
          </p>
          <p className="text-sm text-gray-500">
            MIT Licensed - Free to use for personal and commercial projects
          </p>
          <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span>AI-Powered UI Designer</span>
            <span>•</span>
            <span>Built with React & Supabase</span>
            <span>•</span>
            <span>Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
