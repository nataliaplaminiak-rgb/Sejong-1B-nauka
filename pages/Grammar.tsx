import React, { useState, useMemo } from 'react';
import { GRAMMAR_DATA } from '../data';
import { Star, Book, Search } from 'lucide-react';

export const Grammar: React.FC = () => {
  const [selectedGrammar, setSelectedGrammar] = useState(GRAMMAR_DATA[0]);
  const [selectedChapter, setSelectedChapter] = useState<number | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  // Chapters list
  const chapters = ['All', ...Array.from(new Set(GRAMMAR_DATA.map(g => g.chapter))).sort((a,b) => (a as number) - (b as number))];

  const filteredGrammar = useMemo(() => {
    return GRAMMAR_DATA.filter(g => {
      const matchesChapter = selectedChapter === 'All' || g.chapter === selectedChapter;
      const matchesSearch = g.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            g.meaning.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesChapter && matchesSearch;
    });
  }, [selectedChapter, searchTerm]);

  return (
    <div className="h-full flex flex-col space-y-4">
       <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Gramatyka (Grammar)</h2>
          <p className="text-gray-500">Zasady, formy i przykłady użycia</p>
        </div>
      </header>

      {/* Top Navigation / Filter Area - Analogous to Vocabulary */}
      <div className="bg-white p-4 rounded-xl border border-green-100 shadow-sm flex flex-col gap-4">
        
        {/* Row 1: Search & Chapter Filters */}
        <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Szukaj gramatyki..." 
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar items-center">
                <span className="text-sm text-gray-500 whitespace-nowrap font-medium mr-2">Rozdział:</span>
                {chapters.map(ch => (
                    <button
                        key={ch}
                        onClick={() => setSelectedChapter(ch as number | 'All')}
                        className={`px-3 py-1.5 rounded-lg text-sm whitespace-nowrap border transition-colors ${
                            selectedChapter === ch 
                            ? 'bg-blue-600 text-white border-blue-600' 
                            : 'bg-white text-gray-600 border-gray-200 hover:bg-blue-50'
                        }`}
                    >
                        {ch === 'All' ? 'Wszystkie' : ch}
                    </button>
                ))}
            </div>
        </div>

        {/* Row 2: Grammar Points Horizontal List */}
        <div className="border-t border-gray-100 pt-3">
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                {filteredGrammar.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setSelectedGrammar(item)}
                        className={`flex-shrink-0 px-4 py-2 rounded-lg border text-sm font-bold transition-all ${
                            selectedGrammar.id === item.id 
                            ? 'bg-green-100 text-green-800 border-green-300 ring-1 ring-green-300' 
                            : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-white hover:border-green-200'
                        }`}
                    >
                        <span className="mr-2 text-xs font-normal text-gray-400">#{item.chapter}</span>
                        {item.title}
                    </button>
                ))}
                {filteredGrammar.length === 0 && (
                    <span className="text-gray-400 text-sm py-2">Brak wyników.</span>
                )}
            </div>
        </div>
      </div>

      {/* Detail View - Full Width */}
      <div className="flex-1 bg-white rounded-xl border border-green-100 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 md:p-12 overflow-y-auto max-h-[calc(100vh-280px)]">
            <header className="mb-8 border-b border-gray-100 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-bold rounded-full uppercase tracking-wide">
                        Rozdział {selectedGrammar.chapter}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-bold text-green-800 mb-2 leading-tight font-['Noto_Sans_KR']">
                      {selectedGrammar.title}
                  </h2>
              </div>
              <p className="text-xl md:text-2xl text-gray-600 font-medium text-right md:text-left self-start md:self-end">
                  {selectedGrammar.meaning}
              </p>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Form Section */}
                <section className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-blue-800 mb-4 uppercase tracking-wider">
                        <Book size={20} /> Konstrukcja (Form)
                    </h3>
                    <div className="text-gray-800 font-medium text-lg font-['Noto_Sans_KR'] leading-relaxed">
                        {selectedGrammar.form}
                    </div>
                </section>

                {/* Explanation Section */}
                <section className="bg-orange-50/50 p-6 rounded-2xl border border-orange-100">
                    <h3 className="flex items-center gap-2 text-lg font-bold text-orange-800 mb-4 uppercase tracking-wider">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div> Wyjaśnienie
                    </h3>
                    <p className="text-gray-800 text-lg leading-relaxed">
                        {selectedGrammar.explanation}
                    </p>
                </section>
            </div>

            {/* Examples Section - Full Width */}
            <section className="mt-8">
                <h3 className="flex items-center gap-2 text-xl font-bold text-gray-800 mb-6 border-l-4 border-green-500 pl-3">
                    Przykłady (Examples)
                </h3>
                <div className="grid gap-4">
                  {selectedGrammar.examples.map((ex, idx) => (
                    <div key={idx} className="flex gap-4 items-center p-5 bg-white border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:border-green-200 transition-all group">
                      <div className="w-10 h-10 bg-green-50 text-green-600 rounded-full flex items-center justify-center flex-shrink-0 group-hover:bg-green-600 group-hover:text-white transition-colors">
                          <Star size={20} />
                      </div>
                      <span className="text-gray-800 leading-relaxed font-medium text-xl font-['Noto_Sans_KR']">
                          {ex}
                      </span>
                    </div>
                  ))}
                </div>
            </section>
          </div>
      </div>
    </div>
  );
};