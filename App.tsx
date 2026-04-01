
import React, { useState, useEffect } from 'react';
import NewsFeed from './components/NewsFeed';
import PCBuilder from './components/PCBuilder';

enum Tab {
  NEWS = 'news',
  BUILDER = 'builder'
}

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.NEWS);

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-xl">M</div>
            <h1 className="text-xl font-bold tracking-tight text-white hidden sm:block">PC MASTERMIND</h1>
          </div>
          
          <nav className="flex gap-4">
            <button
              onClick={() => setActiveTab(Tab.NEWS)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === Tab.NEWS ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Новости
            </button>
            <button
              onClick={() => setActiveTab(Tab.BUILDER)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === Tab.BUILDER ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Конфигуратор
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8">
        {activeTab === Tab.NEWS ? <NewsFeed /> : <PCBuilder />}
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-900 text-center text-gray-500 text-sm">
        <p>&copy; 2024 PC Mastermind. На базе Google Gemini AI.</p>
      </footer>
    </div>
  );
};

export default App;
