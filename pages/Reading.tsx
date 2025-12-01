import React, { useState } from 'react';
import { READING_DATA } from '../data';
import { BookOpen, Globe, ChevronDown, ChevronUp } from 'lucide-react';

export const Reading: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(READING_DATA[0].id);
  const [showTranslation, setShowTranslation] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleTranslation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTranslation(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6 pb-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Czytanki (Reading)</h2>
          <p className="text-gray-500">Krótkie teksty do ćwiczenia czytania z każdego rozdziału.</p>
        </div>
      </header>

      <div className="grid gap-4">
        {READING_DATA.map((passage) => {
          const isExpanded = expandedId === passage.id;
          const isTranslated = showTranslation[passage.id];

          return (
            <div 
              key={passage.id} 
              className={`bg-white rounded-xl border transition-all duration-300 overflow-hidden ${isExpanded ? 'border-green-300 shadow-md ring-1 ring-green-100' : 'border-gray-200 hover:border-green-200'}`}
            >
              <div 
                onClick={() => toggleExpand(passage.id)}
                className="p-5 flex items-center justify-between cursor-pointer bg-white"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${isExpanded ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700'}`}>
                    {passage.chapter}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-800">{passage.title}</h3>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   {isExpanded && (
                    <button
                      onClick={(e) => toggleTranslation(passage.id, e)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-2 transition-colors ${isTranslated ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                      <Globe size={16} />
                      {isTranslated ? 'Ukryj PL' : 'Pokaż PL'}
                    </button>
                   )}
                   {isExpanded ? <ChevronUp className="text-gray-400" /> : <ChevronDown className="text-gray-400" />}
                </div>
              </div>

              {isExpanded && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-gray-50/30">
                  <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <p className="text-xl md:text-2xl leading-loose font-medium text-gray-800 font-['Noto_Sans_KR']">
                      {passage.korean}
                    </p>
                  </div>
                  
                  {isTranslated && (
                    <div className="mt-4 p-5 bg-blue-50 rounded-xl border border-blue-100 text-gray-700 leading-relaxed animate-in fade-in slide-in-from-top-2">
                      <h4 className="text-xs font-bold text-blue-500 uppercase mb-2">Tłumaczenie</h4>
                      {passage.polish}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};