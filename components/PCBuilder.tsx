
import React, { useState } from 'react';
import { PCComponent, AnalysisResult } from '../types';
import { analyzePCBuild } from '../services/geminiService';

const PCBuilder: React.FC = () => {
  const [components, setComponents] = useState<PCComponent>({
    cpu: '',
    gpu: '',
    motherboard: '',
    psu: '',
    storage: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setComponents(prev => ({ ...prev, [name]: value }));
  };

  const handleAnalyze = async () => {
    if (!components.cpu || !components.gpu) {
      setError('Пожалуйста, укажите хотя бы Процессор и Видеокарту для базового анализа.');
      return;
    }
    setError(null);
    setLoading(true);
    setResult(null);
    try {
      const analysis = await analyzePCBuild(components);
      setResult(analysis);
    } catch (err) {
      setError('Не удалось проанализировать сборку. Проверьте интернет-соединение или попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  const inputFields = [
    { label: 'Процессор (CPU)', name: 'cpu', icon: 'M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41' },
    { label: 'Видеокарта (GPU)', name: 'gpu', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { label: 'Материнская плата', name: 'motherboard', icon: 'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z' },
    { label: 'Блок питания (PSU)', name: 'psu', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
    { label: 'Накопитель (SSD / HDD)', name: 'storage', icon: 'M20 7H4M20 12H4M20 17H4' }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h2 className="text-4xl font-extrabold text-white mb-4">Соберите ПК своей мечты</h2>
        <p className="text-gray-400 text-lg">Введите названия комплектующих, и наш ИИ рассчитает всё остальное.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-900/40 p-8 rounded-3xl border border-gray-800">
        {inputFields.map((field) => (
          <div key={field.name} className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-gray-400 ml-1">{field.label}</label>
            <div className="relative">
              <input
                type="text"
                name={field.name}
                value={(components as any)[field.name]}
                onChange={handleInputChange}
                placeholder={`напр. ${field.name === 'cpu' ? 'Intel i7-13700K' : field.name === 'gpu' ? 'RTX 4070' : 'Ваша модель...'}`}
                className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder-gray-700"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={field.icon} />
                </svg>
              </div>
            </div>
          </div>
        ))}
        
        <div className="md:col-span-2 mt-4">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
              loading 
                ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transform hover:scale-[1.01]'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                ИИ анализирует комплектующие...
              </span>
            ) : 'Рассчитать производительность и совместимость'}
          </button>
          {error && <p className="mt-4 text-center text-red-400 text-sm font-medium">{error}</p>}
        </div>
      </div>

      {result && (
        <div className="bg-gray-900 border border-blue-900/30 rounded-3xl p-8 space-y-12 animate-in zoom-in-95 duration-500">
          {/* Main Health Section */}
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center border-b border-gray-800 pb-8">
            <div className="relative flex-shrink-0">
              <div className="w-32 h-32 rounded-full border-4 border-gray-800 flex items-center justify-center relative overflow-hidden">
                <div 
                  className="absolute bottom-0 w-full bg-blue-600 transition-all duration-1000 ease-out" 
                  style={{ height: `${result.bottleneckPercentage}%` }}
                ></div>
                <div className="z-10 text-3xl font-black text-white">{result.bottleneckPercentage}%</div>
              </div>
              <div className="mt-3 text-center text-xs font-bold uppercase tracking-widest text-gray-500">Bottleneck</div>
            </div>
            
            <div className="flex-1 space-y-3">
              <h3 className="text-2xl font-bold text-white">Анализ системы</h3>
              <p className="text-gray-300 leading-relaxed italic">"{result.bottleneckDescription}"</p>
              <div className="flex items-center gap-2 text-sm">
                <span className="font-bold text-gray-400 uppercase tracking-tighter">Статус сборки:</span>
                <span className={`px-2 py-0.5 rounded-md font-bold uppercase text-[10px] ${result.compatibility.toLowerCase().includes('несовместим') || result.compatibility.toLowerCase().includes('ошибка') ? 'bg-red-500/20 text-red-500' : 'bg-green-500/20 text-green-500'}`}>
                  {result.compatibility}
                </span>
              </div>
            </div>
          </div>

          {/* Game Performance Section */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 012-2h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5z" />
              </svg>
              Ожидаемый FPS в играх
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {result.gamePerformance?.map((perf, idx) => (
                <div key={idx} className="bg-gray-950 border border-gray-800 p-4 rounded-2xl hover:border-orange-500/30 transition-all">
                  <div className="text-xs font-bold text-gray-500 uppercase mb-1">{perf.game}</div>
                  <div className="text-2xl font-black text-white mb-2">{perf.fps} <span className="text-sm font-normal text-gray-400">FPS</span></div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] px-2 py-0.5 bg-gray-900 text-gray-400 rounded w-fit">{perf.resolution}</span>
                    <span className="text-[10px] px-2 py-0.5 bg-gray-900 text-gray-400 rounded w-fit">{perf.settings}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Useful Software Section */}
          <div className="space-y-6">
            <h4 className="text-xl font-bold text-white flex items-center gap-2">
              <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Рекомендуемое ПО
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.usefulSoftware?.map((sw, idx) => (
                <div key={idx} className="bg-gray-950/50 border border-gray-800 p-4 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-sm font-bold text-white">{sw.name}</span>
                    <span className="text-[9px] font-bold text-green-500 uppercase bg-green-500/10 px-1.5 py-0.5 rounded">{sw.category}</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-tight">{sw.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Recommendations & Sources */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-800 pt-8">
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Советы по улучшению
              </h4>
              <ul className="space-y-3">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex gap-3 text-sm text-gray-400 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0"></span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2">
                <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Источники данных
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {result.sources.length > 0 ? result.sources.map((src, i) => (
                  <a 
                    key={i} 
                    href={src.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-gray-950 border border-gray-800 rounded-xl text-xs text-gray-400 hover:text-white hover:border-indigo-500 transition-all flex items-center justify-between group"
                  >
                    <span className="truncate pr-2">{src.title}</span>
                    <svg className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7-7 7" />
                    </svg>
                  </a>
                )) : (
                  <p className="text-sm text-gray-600 italic">Данные основаны на внутренней базе ИИ.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PCBuilder;
