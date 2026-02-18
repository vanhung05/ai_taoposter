
import React, { useState, useRef, useEffect } from 'react';
import { PosterConfig, GeneratedPoster, ZodiacYear, PosterStyle, PosterDimension } from './types';
import Sidebar from './components/Sidebar';
import PosterCard from './components/PosterCard';
import { generatePosters } from './services/geminiService';

const INITIAL_CONFIG: PosterConfig = {
  title: '',
  artist: '',
  time: '',
  location: '',
  slogan: '',
  zodiac: ZodiacYear.Dragon,
  style: PosterStyle.TraditionalTet,
  primaryColor: '#EE2B2E',
  decorations: ['apricot', 'fireworks', 'lanterns'],
  dimension: PosterDimension.Facebook,
  syncFace: true,
  autoLighting: true,
  isPro: true // Default to Pro for better Vietnamese support
};

const App: React.FC = () => {
  const [config, setConfig] = useState<PosterConfig>(INITIAL_CONFIG);
  const [images, setImages] = useState<string[]>([]);
  const [results, setResults] = useState<GeneratedPoster[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Auto scroll to results when they are generated
  useEffect(() => {
    if (results.length > 0 && resultsRef.current && window.innerWidth < 768) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [results]);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // If Pro mode is enabled, check for API key selection as per mandatory requirement
      if (config.isPro) {
        // @ts-ignore - aistudio is pre-configured and injected into the window object by the environment
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
          // @ts-ignore - aistudio is pre-configured and injected into the window object by the environment
          await window.aistudio.openSelectKey();
        }
      }

      const posters = await generatePosters(config, images);
      setResults(posters);
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setError("Vui lòng chọn lại API Key có hiệu lực để tiếp tục.");
        // @ts-ignore - aistudio is pre-configured in the environment
        await window.aistudio.openSelectKey();
      } else {
        setError("Không thể tạo poster. Vui lòng thử lại sau. (Lỗi: " + (err.message || "Unknown") + ")");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (poster: GeneratedPoster) => {
    alert("Tính năng chỉnh sửa chi tiết đang được phát triển. Hiện tại bạn có thể thay đổi thông tin ở bảng điều khiển và nhấn 'Tạo Poster' lại.");
  };

  return (
    <div className="flex flex-col md:flex-row md:h-screen bg-slate-50 md:overflow-hidden min-h-screen">
      {/* Left Column - Sidebar Wrapper */}
      <div className="w-full md:w-[400px] lg:w-[450px] flex-shrink-0 bg-white shadow-2xl z-10 flex flex-col md:h-full border-b md:border-b-0 md:border-r border-slate-200">
        <div className="p-4 md:p-6 border-b border-slate-100 bg-white sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-red-600 rounded-lg flex items-center justify-center text-white shadow-lg rotate-3">
              <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">PosterFest <span className="text-red-600">AI</span></h1>
              <p className="hidden md:block text-xs font-medium text-slate-500">Thiết kế Poster Đẳng Cấp</p>
            </div>
          </div>
        </div>
        <div className="md:flex-1 md:overflow-hidden">
          <Sidebar 
            config={config} 
            setConfig={setConfig} 
            images={images} 
            setImages={setImages} 
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </div>
      </div>

      {/* Right Column - Results Area */}
      <div className="flex-1 md:h-full md:overflow-y-auto p-4 md:p-8 relative bg-slate-50 min-h-[50vh]">
        <header ref={resultsRef} className="mb-6 md:mb-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 md:pt-0">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Kết quả Sáng tạo</h2>
            <p className="text-sm text-slate-500 mt-1">
              Dựa trên trí tuệ nhân tạo {config.isPro ? 'Gemini 3 Pro' : 'Gemini Flash'}.
            </p>
          </div>
          {results.length > 0 && (
             <button 
              onClick={() => setResults([])}
              className="text-sm font-medium text-slate-400 hover:text-red-600 transition-colors flex items-center gap-1 w-fit"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              Xóa kết quả
            </button>
          )}
        </header>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 flex items-center gap-3 animate-pulse">
            <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <span className="font-medium text-sm">{error}</span>
          </div>
        )}

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-10 md:py-20 text-center">
            <div className="relative w-16 h-16 md:w-24 md:h-24 mb-6">
              <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
              <div className="absolute inset-3 md:inset-4 bg-red-100 rounded-full flex items-center justify-center">
                <svg className={`w-6 h-6 md:w-8 md:h-8 animate-pulse ${config.isPro ? 'text-amber-500' : 'text-red-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-slate-800">AI đang thiết kế Poster...</h3>
            <div className="mt-4 space-y-2 max-w-sm px-4">
              <p className="text-xs md:text-sm text-slate-500 italic">"Đang tinh chỉnh font chữ tiếng Việt..."</p>
              <p className="text-xs md:text-sm text-slate-500 italic">"Đang kết xuất bản vẽ chất lượng cao..."</p>
            </div>
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-8 pb-20">
            {results.map((poster) => (
              <PosterCard key={poster.id} poster={poster} onEdit={handleEdit} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 md:py-20 text-center opacity-40">
            <div className="w-24 h-24 md:w-32 md:h-32 bg-slate-200 rounded-3xl flex items-center justify-center mb-6">
              <svg className="w-12 h-12 md:w-16 md:h-16 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            </div>
            <h3 className="text-lg md:text-xl font-medium text-slate-400 px-4">Chưa có Poster nào được tạo</h3>
            <p className="text-xs md:text-sm text-slate-400 max-w-xs mx-auto mt-2 px-4">Điền thông tin ở phần trên và nhấn "Tạo Poster" để bắt đầu.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
