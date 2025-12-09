import { ComponentRecommendation } from '../types/design';
import { CheckCircle2, Circle, Layers } from 'lucide-react';

interface ComponentRecommendationsProps {
  components: ComponentRecommendation[];
}

export function ComponentRecommendations({ components }: ComponentRecommendationsProps) {
  if (components.length === 0) {
    return null;
  }

  const suggested = components.filter(c => c.suggested);
  const optional = components.filter(c => !c.suggested);

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl shadow-lg">
          <Layers className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Components</h2>
          <p className="text-sm text-gray-500">Recommended UI elements for your design</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center space-x-2">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <span>Suggested Components</span>
          </h3>
          <div className="space-y-2">
            {suggested.map((component, index) => (
              <div
                key={component.name}
                className="group p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl hover:border-green-400 transition-all duration-300 hover:shadow-md animate-fadeIn"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                      <h4 className="font-semibold text-gray-900">{component.name}</h4>
                    </div>
                    <p className="text-sm text-gray-600 ml-6">{component.description}</p>
                    <span className="inline-block mt-2 ml-6 px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                      {component.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {optional.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center space-x-2">
              <Circle className="w-5 h-5 text-gray-400" />
              <span>Optional Components</span>
            </h3>
            <div className="space-y-2">
              {optional.map((component, index) => (
                <div
                  key={component.name}
                  className="group p-4 bg-gray-50 border-2 border-gray-200 rounded-xl hover:border-gray-400 transition-all duration-300 hover:shadow-md animate-fadeIn"
                  style={{ animationDelay: `${(suggested.length + index) * 50}ms` }}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Circle className="w-4 h-4 text-gray-400 flex-shrink-0" />
                        <h4 className="font-semibold text-gray-900">{component.name}</h4>
                      </div>
                      <p className="text-sm text-gray-600 ml-6">{component.description}</p>
                      <span className="inline-block mt-2 ml-6 px-2 py-1 bg-gray-200 text-gray-700 text-xs font-medium rounded-full">
                        {component.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
