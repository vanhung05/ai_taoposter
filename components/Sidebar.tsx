
import React, { useState } from 'react';
import { 
  PosterConfig, 
  ZodiacYear, 
  PosterStyle, 
  PosterDimension 
} from '../types';
import { 
  ZODIAC_OPTIONS, 
  STYLE_OPTIONS, 
  DECORATION_OPTIONS, 
  COLOR_OPTIONS 
} from '../constants';

interface SidebarProps {
  config: PosterConfig;
  setConfig: React.Dispatch<React.SetStateAction<PosterConfig>>;
  images: string[];
  setImages: React.Dispatch<React.SetStateAction<string[]>>;
  onGenerate: () => void;
  isLoading: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ config, setConfig, images, setImages, onGenerate, isLoading }) => {
  const [customColor, setCustomColor] = useState('#ffffff');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files) as File[];
      newFiles.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setImages(prev => [...prev, reader.result as string].slice(0, 5)); // Limit to 5 images
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const toggleDecoration = (id: string) => {
    setConfig(prev => ({
      ...prev,
      decorations: prev.decorations.includes(id)
        ? prev.decorations.filter(d => d !== id)
        : [...prev.decorations, id]
    }));
  };

  return (
    <div className="h-full md:overflow-y-auto p-6 space-y-8 bg-white border-r border-slate-200">
      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs">1</span>
          Ảnh nhân vật chính
        </h2>
        <div className="grid grid-cols-3 gap-2 mb-3">
          {images.map((img, i) => (
            <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border">
              <img src={img} alt="Upload" className="w-full h-full object-cover" />
              <button 
                onClick={() => removeImage(i)}
                className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
            </div>
          ))}
          {images.length < 5 && (
            <label className="aspect-square border-2 border-dashed border-slate-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              <span className="text-xs text-slate-500 mt-1">Thêm ảnh</span>
              <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>
          )}
        </div>
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input 
              type="checkbox" 
              checked={config.syncFace} 
              onChange={(e) => setConfig({...config, syncFace: e.target.checked})}
              className="rounded text-red-600 focus:ring-red-500"
            />
            Đồng bộ gương mặt giữa các ảnh
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
            <input 
              type="checkbox" 
              checked={config.autoLighting} 
              onChange={(e) => setConfig({...config, autoLighting: e.target.checked})}
              className="rounded text-red-600 focus:ring-red-500"
            />
            Tự sửa ánh sáng & màu sắc
          </label>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs">2</span>
          Nội dung poster
        </h2>
        <div className="space-y-3">
          <input 
            placeholder="Tiêu đề chương trình"
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none text-sm"
            value={config.title}
            onChange={(e) => setConfig({...config, title: e.target.value})}
          />
          <input 
            placeholder="Tên người chủ trì / nghệ sĩ"
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none text-sm"
            value={config.artist}
            onChange={(e) => setConfig({...config, artist: e.target.value})}
          />
          <input 
            placeholder="Thời gian sự kiện"
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none text-sm"
            value={config.time}
            onChange={(e) => setConfig({...config, time: e.target.value})}
          />
          <input 
            placeholder="Địa điểm tổ chức"
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none text-sm"
            value={config.location}
            onChange={(e) => setConfig({...config, location: e.target.value})}
          />
          <textarea 
            placeholder="Câu slogan / mô tả ngắn"
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-red-500 outline-none text-sm h-20"
            value={config.slogan}
            onChange={(e) => setConfig({...config, slogan: e.target.value})}
          />
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs">3</span>
          Chế độ AI
        </h2>
        <div className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${config.isPro ? 'border-amber-400 bg-amber-50' : 'border-slate-100 bg-slate-50'}`}
             onClick={() => setConfig({...config, isPro: !config.isPro})}>
          <div className="flex items-center justify-between mb-2">
            <span className={`text-sm font-bold flex items-center gap-2 ${config.isPro ? 'text-amber-700' : 'text-slate-700'}`}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.9L9.03 1.703a2 2 0 011.94 0L17.834 4.9a1 1 0 01.53.88v3.947c0 4.073-2.736 7.569-6.816 8.52l-.548.128a2 2 0 01-1.001 0l-.548-.128C5.37 17.296 2.633 13.8 2.633 9.727V5.78a1 1 0 01.533-.88zM10 11.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd"></path></svg>
              Chế độ Pro (Khuyên dùng)
            </span>
            <div className={`w-10 h-5 rounded-full relative transition-colors ${config.isPro ? 'bg-amber-500' : 'bg-slate-300'}`}>
              <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${config.isPro ? 'left-6' : 'left-1'}`}></div>
            </div>
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            Sử dụng Gemini 3 Pro để fix lỗi font chữ tiếng Việt, tăng độ phân giải lên 2K và xử lý bố cục chuyên nghiệp hơn. (Yêu cầu API key cá nhân)
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-xs">4</span>
          Chủ đề & Trang trí
        </h2>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
             <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Năm linh vật</label>
              <select 
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white text-sm"
                value={config.zodiac}
                onChange={(e) => setConfig({...config, zodiac: e.target.value as ZodiacYear})}
              >
                {ZODIAC_OPTIONS.map(z => <option key={z} value={z}>{z}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Phong cách</label>
              <select 
                className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white text-sm"
                value={config.style}
                onChange={(e) => setConfig({...config, style: e.target.value as PosterStyle})}
              >
                {STYLE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Màu sắc chủ đạo</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map(c => (
                <button
                  key={c.name}
                  onClick={() => setConfig({...config, primaryColor: c.value === 'custom' ? customColor : c.value})}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${config.primaryColor === (c.value === 'custom' ? customColor : c.value) ? 'border-red-500 bg-red-50' : 'border-slate-200 hover:bg-slate-50'}`}
                >
                  <span className="flex items-center gap-1.5">
                    {c.value !== 'custom' && <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.value }} />}
                    {c.name}
                  </span>
                </button>
              ))}
              <input 
                type="color" 
                value={customColor} 
                onChange={(e) => {
                  setCustomColor(e.target.value);
                  setConfig({...config, primaryColor: e.target.value});
                }}
                className="w-8 h-8 p-0 border-0 bg-transparent cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {DECORATION_OPTIONS.map(opt => (
              <label key={opt.id} className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                <input 
                  type="checkbox"
                  checked={config.decorations.includes(opt.id)}
                  onChange={() => toggleDecoration(opt.id)}
                  className="rounded text-red-600 focus:ring-red-500"
                />
                {opt.label}
              </label>
            ))}
          </div>
          
          <div className="pt-2">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Kích thước poster</label>
            <select 
              className="w-full px-3 py-2 border border-slate-300 rounded-md bg-white text-sm"
              value={config.dimension}
              onChange={(e) => setConfig({...config, dimension: e.target.value as PosterDimension})}
            >
              {Object.values(PosterDimension).map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
        </div>
      </section>

      <button
        onClick={onGenerate}
        disabled={isLoading || !config.title}
        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transform transition-all active:scale-95 flex items-center justify-center gap-3 ${
          isLoading || !config.title 
            ? 'bg-slate-300 cursor-not-allowed' 
            : config.isPro 
              ? 'bg-gradient-to-r from-amber-600 to-amber-400 text-white hover:from-amber-700 hover:to-amber-500'
              : 'bg-gradient-to-r from-red-600 to-orange-500 text-white hover:from-red-700 hover:to-orange-600'
        }`}
      >
        {isLoading ? (
          <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        ) : (
          <>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 2a1 1 0 011 1v1h1a1 1 0 110 2h-1v1a1 1 0 11-2 0V6H8a1 1 0 010-2h1V3a1 1 0 011-1zm-3 7a2 2 0 00-2 2v5a2 2 0 002 2h6a2 2 0 002-2v-5a2 2 0 00-2-2H7zm0 2h6v5H7v-5z" clipRule="evenodd"></path></svg>
            Tạo Poster {config.isPro ? 'Pro' : ''}
          </>
        )}
      </button>
      <div className="text-center pb-8 md:pb-0">
        <p className="text-[10px] text-slate-400 italic">Sử dụng Gemini AI để xử lý hình ảnh.</p>
        {config.isPro && <p className="text-[11px] text-amber-500 font-black mt-2 uppercase tracking-widest animate-pulse">Hungdz30cm</p>}
      </div>
    </div>
  );
};

export default Sidebar;
