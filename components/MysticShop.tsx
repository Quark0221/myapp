
import React, { useRef } from 'react';
import { CustomAudio } from '../types';

interface Props {
  stardust: number;
  unlocked: string[];
  active: string;
  customRingtones: CustomAudio[];
  onUnlock: (id: string, cost: number) => void;
  onSelect: (url: string) => void;
  onUpload: (name: string, url: string) => void;
}

const SHOP_ITEMS = [
  { id: 'classic', name: '经典铃声', cost: 0, icon: '🔔', url: 'https://www.soundjay.com/buttons/beep-07a.mp3' },
  { id: 'zen', name: '颂钵禅音', cost: 300, icon: '🧘', url: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3' },
  { id: 'bird', name: '森林晨鸣', cost: 800, icon: '🌲', url: 'https://www.soundjay.com/nature/wind-chime-1.mp3' },
  { id: 'rain', name: '午夜细雨', cost: 1500, icon: '🌧️', url: 'https://www.soundjay.com/nature/rain-01.mp3' }
];

const MysticShop: React.FC<Props> = ({ stardust, unlocked, active, customRingtones, onUnlock, onSelect, onUpload }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      onUpload(file.name.slice(0, 15), url);
    }
  };

  return (
    <div className="space-y-10 pb-16">
      <header className="px-2">
        <h2 className="text-3xl font-fun font-bold text-slate-800">音频工作室</h2>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">解锁或上传你的专属铃声</p>
      </header>

      {/* 上传自定义 */}
      <div className="glass-card p-10 border-dashed border-4 border-indigo-100 bg-indigo-50/20 flex flex-col items-center group hover:border-indigo-300 transition-all">
        <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-[1.5rem] flex items-center justify-center text-2xl mb-5 shadow-xl shadow-indigo-200 group-hover:scale-110 transition-transform">
          ⚡
        </div>
        <p className="text-base font-bold text-slate-800 mb-2">自定义铃声</p>
        <p className="text-[10px] text-slate-400 font-bold mb-8 text-center uppercase tracking-[0.2em]">处理费：100 星尘</p>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="audio/*" 
          onChange={handleFileUpload} 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          disabled={stardust < 100}
          className="btn-vibrant w-full py-4 text-xs uppercase tracking-[0.2em] disabled:opacity-50"
        >
          选择 MP3 / WAV 文件
        </button>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center px-2">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">市场收藏</h3>
          <span className="text-[10px] text-indigo-400 font-bold underline">查看全部</span>
        </div>
        
        {SHOP_ITEMS.map(item => {
          const isUnlocked = unlocked.includes(item.id);
          const isActive = active === item.url;
          
          return (
            <div key={item.id} className={`glass-card p-6 flex items-center justify-between transition-all ${isActive ? 'ring-2 ring-indigo-500 bg-indigo-50/50' : ''}`}>
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-slate-50">
                  {item.icon}
                </div>
                <div>
                  <p className="font-bold text-slate-800 text-sm">{item.name}</p>
                  <p className={`text-[10px] font-bold uppercase mt-1 ${isUnlocked ? 'text-indigo-400' : 'text-slate-400'}`}>
                    {isUnlocked ? '已拥有' : `✦ ${item.cost}`}
                  </p>
                </div>
              </div>
              
              {isUnlocked ? (
                <button 
                  onClick={() => onSelect(item.url)}
                  className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase transition-all ${
                    isActive ? 'bg-indigo-600 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'
                  }`}
                >
                  {isActive ? '已应用' : '使用'}
                </button>
              ) : (
                <button 
                  onClick={() => onUnlock(item.id, item.cost)}
                  disabled={stardust < item.cost}
                  className="px-8 py-3 rounded-2xl text-[10px] font-black uppercase btn-vibrant disabled:opacity-50"
                >
                  解锁
                </button>
              )}
            </div>
          );
        })}

        {customRingtones.length > 0 && (
          <>
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2 mt-10">自定义上传</h3>
             {customRingtones.map(audio => (
              <div key={audio.id} className={`glass-card p-6 flex items-center justify-between ${active === audio.url ? 'ring-2 ring-indigo-500 bg-indigo-50/50' : ''}`}>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 bg-pink-100 text-pink-500 rounded-2xl flex items-center justify-center text-2xl">🎵</div>
                  <p className="font-bold text-slate-800 text-sm truncate w-32">{audio.name}</p>
                </div>
                <button 
                  onClick={() => onSelect(audio.url)}
                  className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase ${active === audio.url ? 'bg-indigo-600 text-white shadow-xl' : 'bg-white text-slate-400 border border-slate-100'}`}
                >
                  {active === audio.url ? '已应用' : '使用'}
                </button>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default MysticShop;
