
import React from 'react';
import { GeneratedPoster } from '../types';

interface PosterCardProps {
  poster: GeneratedPoster;
  onEdit: (poster: GeneratedPoster) => void;
}

const PosterCard: React.FC<PosterCardProps> = ({ poster, onEdit }) => {
  const download = (format: 'png' | 'jpg') => {
    const link = document.createElement('a');
    link.href = poster.url;
    link.download = `poster-${poster.id}.${format}`;
    link.click();
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all group flex flex-col border border-slate-100">
      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
        <img 
          src={poster.url} 
          alt="Generated Poster" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button 
            onClick={() => window.open(poster.url, '_blank')}
            className="p-3 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40 transition-colors"
            title="Xem trước"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
          </button>
          <button 
            onClick={() => onEdit(poster)}
            className="p-3 bg-white/20 backdrop-blur rounded-full text-white hover:bg-white/40 transition-colors"
            title="Sửa lại"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
          </button>
        </div>
      </div>
      <div className="p-4 bg-white">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-medium text-slate-800">Bản mẫu #{poster.id.slice(-4)}</h3>
          <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-600 rounded-full font-bold uppercase tracking-wide">Ready</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button 
            onClick={() => download('png')}
            className="flex items-center justify-center gap-1 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Tải PNG
          </button>
          <button 
            onClick={() => download('jpg')}
            className="flex items-center justify-center gap-1 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
          >
             <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Tải JPG
          </button>
          <button 
            className="col-span-2 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-colors shadow-sm"
          >
            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.64.304 1.24.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
            Tải File 4K In Ấn
          </button>
        </div>
      </div>
    </div>
  );
};

export default PosterCard;
