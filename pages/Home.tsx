import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Grid, ArrowRight, MessageCircle } from 'lucide-react';

export const Home: React.FC = () => {
  return (
    <div className="space-y-8">
      <section className="text-center py-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          안녕하세요! Welcome back.
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Continue your journey mastering Sejong Korean 1B. Review vocabulary in Polish, practice grammar, or chat with your AI tutor.
        </p>
      </section>

      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/vocabulary" className="group">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-all hover:border-green-300 h-full flex flex-col">
            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-600 group-hover:text-white transition-colors">
              <Grid size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Słownictwo (Vocabulary)</h3>
            <p className="text-gray-600 mb-6 flex-1">
              Master essential words for daily life with Polish translations. Topics include Food, Hobbies, Shopping, and more.
            </p>
            <div className="flex items-center text-green-600 font-medium">
              Start Learning <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>

        <Link to="/grammar" className="group">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 hover:shadow-md transition-all hover:border-green-300 h-full flex flex-col">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <BookOpen size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Grammar (문법)</h3>
            <p className="text-gray-600 mb-6 flex-1">
              Understand the structure of Korean. Learn particles, verb endings, and sentence construction.
            </p>
            <div className="flex items-center text-blue-600 font-medium">
              Study Rules <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </Link>
        
        <Link to="/tutor" className="md:col-span-2 group">
          <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 rounded-2xl shadow-md text-white h-full flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <MessageCircle size={32} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">AI Korean Tutor</h3>
              <p className="text-green-50">
                Practice conversations and ask questions about the book content with our Gemini-powered AI tutor.
              </p>
            </div>
             <div className="bg-white text-green-700 px-6 py-2 rounded-full font-bold group-hover:bg-green-50 transition-colors">
              Chat Now
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};