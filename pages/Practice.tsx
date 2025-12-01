import React, { useState, useEffect } from 'react';
import { QUIZ_DATA } from '../data';
import { CheckCircle, XCircle, RotateCcw, ArrowRight, Heart } from 'lucide-react';

type QuizMode = 'selection' | 'active' | 'summary';

export const Practice: React.FC = () => {
  const [mode, setMode] = useState<QuizMode>('selection');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  
  // Scramble State
  const [scrambleSelection, setScrambleSelection] = useState<string[]>([]);
  
  const [isAnswered, setIsAnswered] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState(QUIZ_DATA);
  const [currentChapterTitle, setCurrentChapterTitle] = useState<string>('');
  
  // Favorites State
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('sejong_favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('sejong_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const startChapterQuiz = (chapter: number) => {
    setCurrentChapterTitle(`Rozdział ${chapter}`);
    const filtered = QUIZ_DATA.filter(q => q.chapter === chapter);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    setActiveQuestions(shuffled);
    resetQuestionState();
    setMode('active');
  };

  const startFavoritesQuiz = () => {
    const favQuestions = QUIZ_DATA.filter(q => favorites.includes(q.id));
    if (favQuestions.length === 0) return;
    
    setCurrentChapterTitle('Ulubione');
    const shuffled = [...favQuestions].sort(() => Math.random() - 0.5);
    setActiveQuestions(shuffled);
    resetQuestionState();
    setMode('active');
  };

  const resetQuestionState = () => {
    setCurrentQuestionIdx(0);
    setScore(0);
    setIsAnswered(false);
    setSelectedAnswer(null);
    setScrambleSelection([]);
  };

  const handleStandardAnswer = (option: string) => {
    if (isAnswered) return;
    
    setSelectedAnswer(option);
    setIsAnswered(true);
    
    if (option === activeQuestions[currentQuestionIdx].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleScrambleWordClick = (word: string, indexInSelection?: number) => {
    if (isAnswered) return;

    if (indexInSelection !== undefined) {
      // Remove specific index
      setScrambleSelection(prev => prev.filter((_, i) => i !== indexInSelection));
    } else {
      // Add
      setScrambleSelection(prev => [...prev, word]);
    }
  };

  const checkScrambleAnswer = () => {
    if (isAnswered) return;
    
    const constructedSentence = scrambleSelection.join(' ');
    const correct = activeQuestions[currentQuestionIdx].correctAnswer;
    
    setIsAnswered(true);
    
    if (constructedSentence === correct) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIdx < activeQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setIsAnswered(false);
      setSelectedAnswer(null);
      setScrambleSelection([]);
    } else {
      setMode('summary');
    }
  };

  const resetQuiz = () => {
    setMode('selection');
  };

  if (mode === 'selection') {
    return (
      <div className="space-y-8 py-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Ćwiczenia (Practice)</h2>
          <p className="text-gray-600">Wybierz rozdział, aby rozpocząć quiz (Gramatyka + Słownictwo).</p>
        </div>

        {favorites.length > 0 && (
          <div className="max-w-5xl mx-auto mb-8">
            <button 
              onClick={startFavoritesQuiz}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white p-6 rounded-xl shadow-md hover:shadow-lg hover:from-pink-600 hover:to-rose-600 transition-all flex items-center justify-center gap-4"
            >
              <div className="bg-white/20 p-3 rounded-full">
                <Heart fill="white" size={24} />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-xl">Ulubione (Favorites)</h3>
                <p className="text-pink-100 text-sm">{favorites.length} zapisanych pytań</p>
              </div>
            </button>
          </div>
        )}

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {Array.from({ length: 12 }, (_, i) => i + 1).map((chapter) => (
             <button 
             key={chapter}
             onClick={() => startChapterQuiz(chapter)}
             className="group bg-white p-6 rounded-xl border border-green-100 shadow-sm hover:shadow-md hover:border-green-300 transition-all flex flex-col items-center justify-center text-center aspect-square md:aspect-auto md:h-40"
           >
             <div className="w-12 h-12 bg-green-50 text-green-600 rounded-full flex items-center justify-center mb-3 group-hover:bg-green-600 group-hover:text-white transition-colors font-bold text-lg">
               {chapter}
             </div>
             <h3 className="font-bold text-gray-800">Rozdział {chapter}</h3>
             <span className="text-xs text-gray-400 mt-1">
               {QUIZ_DATA.filter(q => q.chapter === chapter).length} pytań
             </span>
           </button>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'summary') {
    return (
      <div className="max-w-md mx-auto py-12 text-center space-y-6">
        <div className="bg-white p-8 rounded-3xl border border-green-100 shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Wynik - {currentChapterTitle}</h2>
          
          <div className="w-32 h-32 mx-auto bg-green-50 rounded-full flex items-center justify-center mb-6">
            <span className={`text-4xl font-black ${score === activeQuestions.length ? 'text-yellow-500' : 'text-green-600'}`}>
              {Math.round((score / activeQuestions.length) * 100)}%
            </span>
          </div>
          
          <p className="text-xl text-gray-700 mb-2">
            Odpowiedziałeś poprawnie na <span className="font-bold text-green-600">{score}</span> z <span className="font-bold text-gray-800">{activeQuestions.length}</span> pytań.
          </p>
          
          <div className="mt-8">
            <button 
              onClick={resetQuiz}
              className="px-8 py-3 bg-green-600 text-white rounded-full font-bold shadow-md hover:bg-green-700 transition-transform hover:scale-105 flex items-center gap-2 mx-auto"
            >
              <RotateCcw size={20} /> Wróć do listy
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = activeQuestions[currentQuestionIdx];
  const isFavorite = favorites.includes(currentQ.id);

  return (
    <div className="max-w-2xl mx-auto py-8">
      {/* Top Bar with Exit */}
      <button 
        onClick={resetQuiz} 
        className="mb-4 text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1"
      >
        <RotateCcw size={14} /> Wyjdź
      </button>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span>Pytanie {currentQuestionIdx + 1} z {activeQuestions.length} ({currentChapterTitle})</span>
          <span>Wynik: {score}</span>
        </div>
        <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-green-500 h-full transition-all duration-300"
            style={{ width: `${((currentQuestionIdx + 1) / activeQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-green-100 shadow-md relative">
        <button 
          onClick={() => toggleFavorite(currentQ.id)}
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <Heart 
            size={24} 
            className={`transition-colors ${isFavorite ? 'text-pink-500 fill-pink-500' : 'text-gray-300'}`} 
          />
        </button>

        <div className="flex items-center gap-2 mb-4">
           <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase ${
            currentQ.type === 'grammar' ? 'bg-blue-100 text-blue-700' : 
            currentQ.type === 'sentence' ? 'bg-purple-100 text-purple-700' : 
            'bg-green-100 text-green-700'
          }`}>
            {currentQ.type === 'grammar' ? 'Gramatyka' : currentQ.type === 'sentence' ? 'Budowa Zdań' : 'Słownictwo'}
          </span>
          {currentQ.format === 'scramble' && (
             <span className="text-xs text-purple-600 font-bold border border-purple-200 px-2 py-0.5 rounded">Scramble</span>
          )}
        </div>
        
        
        <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-8 leading-relaxed pr-8">
          {currentQ.question}
        </h3>

        {currentQ.format === 'standard' ? (
          // Standard Multiple Choice
          <div className="space-y-3">
            {currentQ.options.map((option) => {
              const isSelected = selectedAnswer === option;
              const isCorrect = option === currentQ.correctAnswer;
              
              let btnClass = "w-full p-4 rounded-xl border-2 text-left transition-all font-medium ";
              
              if (isAnswered) {
                if (isCorrect) btnClass += "bg-green-50 border-green-500 text-green-700";
                else if (isSelected && !isCorrect) btnClass += "bg-red-50 border-red-500 text-red-700";
                else btnClass += "bg-gray-50 border-gray-100 text-gray-400";
              } else {
                btnClass += "bg-white border-gray-100 hover:border-green-400 hover:bg-green-50 text-gray-700";
              }

              return (
                <button
                  key={option}
                  onClick={() => handleStandardAnswer(option)}
                  disabled={isAnswered}
                  className={btnClass}
                >
                  <div className="flex justify-between items-center">
                    {option}
                    {isAnswered && isCorrect && <CheckCircle className="text-green-500" size={20} />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-500" size={20} />}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          // Scramble Mode
          <div className="space-y-6">
            {/* Answer Area */}
            <div className={`p-6 rounded-xl border-2 min-h-[80px] flex flex-wrap gap-2 items-center justify-center transition-colors ${
              isAnswered 
                ? (scrambleSelection.join(' ') === currentQ.correctAnswer ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500')
                : 'bg-gray-50 border-dashed border-gray-300'
            }`}>
              {scrambleSelection.length === 0 && !isAnswered && (
                <span className="text-gray-400 text-sm">Kliknij słowa poniżej, aby ułożyć zdanie...</span>
              )}
              {scrambleSelection.map((word, idx) => (
                <button
                  key={`${word}-${idx}`}
                  onClick={() => handleScrambleWordClick(word, idx)}
                  disabled={isAnswered}
                  className="px-4 py-2 bg-white rounded-lg shadow-sm border border-gray-200 font-bold text-gray-800 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors animate-in zoom-in duration-200"
                >
                  {word}
                </button>
              ))}
            </div>
            
            {/* Word Bank */}
            <div className="flex flex-wrap gap-3 justify-center">
               {currentQ.options.map((word, idx) => {
                 const usedCount = scrambleSelection.filter(w => w === word).length;
                 const totalCount = currentQ.options.filter(w => w === word).length;
                 const isUsed = usedCount >= totalCount;

                 return (
                  <button
                    key={`${word}-${idx}`}
                    onClick={() => handleScrambleWordClick(word)}
                    disabled={isUsed || isAnswered}
                    className={`px-4 py-3 rounded-lg font-bold transition-all transform hover:scale-105 active:scale-95 ${
                      isUsed 
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed shadow-none' 
                        : 'bg-white border-2 border-green-100 text-green-700 shadow-sm hover:border-green-400 hover:shadow-md'
                    }`}
                  >
                    {word}
                  </button>
                 );
               })}
            </div>

            {!isAnswered && (
              <button
                onClick={checkScrambleAnswer}
                disabled={scrambleSelection.length === 0}
                className="w-full py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
              >
                Sprawdź Odpowiedź
              </button>
            )}

            {isAnswered && (
               <div className={`text-center font-bold ${scrambleSelection.join(' ') === currentQ.correctAnswer ? 'text-green-600' : 'text-red-600'}`}>
                  {scrambleSelection.join(' ') === currentQ.correctAnswer ? 'Świetnie! Poprawna kolejność.' : `Błąd. Poprawnie: ${currentQ.correctAnswer}`}
               </div>
            )}
          </div>
        )}

        {/* Explanation & Next Button */}
        {isAnswered && (
          <div className="mt-8 pt-6 border-t border-gray-100 animate-in fade-in slide-in-from-bottom-2">
            <div className="bg-gray-50 p-4 rounded-lg mb-6 text-gray-700 text-sm leading-relaxed">
              <span className="font-bold block mb-1">Wyjaśnienie:</span>
              {currentQ.explanation}
            </div>
            <button
              onClick={nextQuestion}
              className="w-full py-3 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-lg"
            >
              {currentQuestionIdx < activeQuestions.length - 1 ? 'Następne pytanie' : 'Zakończ Quiz'} <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};