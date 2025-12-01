import React, { useState } from 'react';
import { Menu, X, BookOpen, MessageCircle, Grid, Home, PenTool, BookOpenText } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={20} /> },
    { name: 'Słownictwo', path: '/vocabulary', icon: <Grid size={20} /> },
    { name: 'Gramatyka', path: '/grammar', icon: <BookOpen size={20} /> },
    { name: 'Czytanki', path: '/reading', icon: <BookOpenText size={20} /> },
    { name: 'Ćwiczenia', path: '/practice', icon: <PenTool size={20} /> },
    { name: 'AI Tutor', path: '/tutor', icon: <MessageCircle size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-green-50/30 flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-green-100 p-4 flex justify-between items-center sticky top-0 z-20">
        <h1 className="text-xl font-bold text-green-800 flex items-center gap-2">
          <span className="bg-green-600 text-white p-1 rounded">세종</span> 한국어 1B
        </h1>
        <button onClick={toggleSidebar} className="text-green-800">
          {isSidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky top-0 h-screen w-64 bg-white border-r border-green-100 shadow-sm
        transform transition-transform duration-300 ease-in-out z-10
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 flex flex-col
      `}>
        <div className="p-6 border-b border-green-100 hidden md:block">
          <h1 className="text-2xl font-bold text-green-800 flex items-center gap-2">
             <span className="bg-green-600 text-white px-2 py-1 rounded text-lg">세종</span> 
             <span className="text-lg">한국어 1B</span>
          </h1>
          <p className="text-xs text-green-600 mt-2 font-medium">Vocabulary & Grammar Book</p>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-colors
                  ${isActive 
                    ? 'bg-green-100 text-green-800 font-semibold' 
                    : 'text-gray-600 hover:bg-green-50 hover:text-green-700'}
                `}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-green-100">
          <div className="bg-green-50 rounded-lg p-4 text-center">
            <p className="text-sm text-green-800 font-medium">Keep Studying!</p>
            <div className="w-full bg-green-200 h-2 rounded-full mt-2">
              <div className="bg-green-500 h-2 rounded-full w-1/3"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto h-[calc(100vh-64px)] md:h-screen scroll-smooth">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-0 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
};