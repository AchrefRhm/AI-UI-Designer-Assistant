import { Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 group">
            <div className="relative">
              <Sparkles className="w-8 h-8 animate-pulse" />
              <div className="absolute inset-0 bg-white/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">AI UI Designer</h1>
              <p className="text-xs text-blue-100">Powered by Intelligent Design</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-90">Created by Achref Rhouma</p>
          </div>
        </div>
      </div>
    </header>
  );
}
