import { ColorPalette as ColorPaletteType } from '../types/design';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface ColorPaletteProps {
  palette: ColorPaletteType | null;
}

export function ColorPalette({ palette }: ColorPaletteProps) {
  const [copiedColor, setCopiedColor] = useState<string | null>(null);

  if (!palette) {
    return null;
  }

  const copyToClipboard = (color: string, name: string) => {
    navigator.clipboard.writeText(color);
    setCopiedColor(name);
    setTimeout(() => setCopiedColor(null), 2000);
  };

  const colors = [
    { name: 'Primary', value: palette.primary },
    { name: 'Secondary', value: palette.secondary },
    { name: 'Accent', value: palette.accent },
    { name: 'Background', value: palette.background },
    { name: 'Text', value: palette.text },
    { name: 'Success', value: palette.success },
    { name: 'Warning', value: palette.warning },
    { name: 'Error', value: palette.error }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Color Palette</h2>
        <p className="text-sm text-gray-500">AI-generated color scheme for your design</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {colors.map((color, index) => (
          <div
            key={color.name}
            className="group relative animate-fadeIn"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <button
              onClick={() => copyToClipboard(color.value, color.name)}
              className="w-full relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <div
                className="h-24 w-full"
                style={{ backgroundColor: color.value }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white rounded-full p-2 shadow-lg">
                  {copiedColor === color.name ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <Copy className="w-5 h-5 text-gray-700" />
                  )}
                </div>
              </div>
            </button>
            <div className="mt-2 text-center">
              <p className="text-sm font-semibold text-gray-900">{color.name}</p>
              <p className="text-xs text-gray-500 font-mono">{color.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 text-2xl">🎨</div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-1">Color Harmony</h3>
            <p className="text-xs text-gray-600">
              This palette is algorithmically generated based on your app description, ensuring visual harmony and accessibility.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
