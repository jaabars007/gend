
import React, { useEffect, useState } from 'react';
import { fetchLatestTechNews } from '../services/geminiService';
import { NewsItem } from '../types';

const NewsFeed: React.FC = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      setLoading(true);
      const data = await fetchLatestTechNews();
      setNews(data);
      setLoading(false);
    };
    loadNews();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-pulse">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-gray-400">Ищем самые свежие новости в сети...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-2">
        <h2 className="text-3xl font-bold text-white">Главные новости дня</h2>
        <p className="text-gray-400">Свежие обновления из мира компьютерного железа.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {news.length > 0 ? (
          news.map((item, idx) => (
            <a
              key={idx}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-6 bg-gray-900/50 border border-gray-800 rounded-2xl hover:border-blue-500/50 hover:bg-gray-800/50 transition-all"
            >
              <div className="flex flex-col h-full">
                <span className="text-xs font-semibold text-blue-500 uppercase tracking-wider mb-2">{item.source}</span>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-3 leading-tight">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm line-clamp-3 mb-4">
                  {item.summary}
                </p>
                <div className="mt-auto flex items-center text-xs text-gray-500 font-medium group-hover:text-gray-300">
                  Читать далее
                  <svg className="w-4 h-4 ml-1 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>
          ))
        ) : (
          <div className="col-span-full text-center py-20 text-gray-500 bg-gray-900 rounded-2xl border border-dashed border-gray-800">
            Новостей пока нет. Загляните позже!
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsFeed;
