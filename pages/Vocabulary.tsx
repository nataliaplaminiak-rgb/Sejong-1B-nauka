import React, { useState } from 'react';
import { VOCABULARY_DATA } from '../data';
import { Search } from 'lucide-react';

export const Vocabulary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Wszystkie');

  const categories = ['Wszystkie', ...Array.from(new Set(VOCABULARY_DATA.map(w => w.category)))];

  const filteredWords = VOCABULARY_DATA.filter(word => {
    const matchesSearch = word.korean.includes(searchTerm) || word.meaning.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Wszystkie' || word.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Słownictwo (Vocabulary)</h2>
          <p className="text-gray-500">Poznaj najważniejsze słowa z Sejong Korean 1B</p>
        </div>
      </header>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl border border-green-100 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Szukaj po koreańsku lub polsku..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-2 rounded-lg text-sm whitespace-nowrap border transition-colors ${selectedCategory === cat ? 'bg-green-600 text-white border-green-600' : 'bg-white text-gray-600 border-gray-200 hover:bg-green-50'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredWords.length === 0 ? (
         <div className="text-center py-12 text-gray-500">
           Nie znaleziono słów pasujących do wyszukiwania.
         </div>
      ) : (
        <div className="bg-white rounded-xl border border-green-100 shadow-sm overflow-hidden">
          <div className="grid grid-cols-12 bg-green-50 p-4 font-semibold text-green-800 text-sm border-b border-green-100">
            <div className="col-span-3 md:col-span-2">Słowo (Word)</div>
            <div className="col-span-4 md:col-span-3">Znaczenie (PL)</div>
            <div className="col-span-5 md:col-span-7">Przykład (Example)</div>
          </div>
          <div className="divide-y divide-gray-100">
            {filteredWords.map((word) => (
              <div key={word.id} className="grid grid-cols-12 p-4 text-sm hover:bg-green-50/30 transition-colors items-center">
                <div className="col-span-3 md:col-span-2 font-bold text-gray-800 text-lg md:text-base">{word.korean}</div>
                <div className="col-span-4 md:col-span-3 text-gray-600">{word.meaning}</div>
                <div className="col-span-5 md:col-span-7 text-gray-500 italic">{word.exampleKorean}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};