
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import BedtimeMonitor from './components/BedtimeMonitor';
import SleepRecorder from './components/SleepRecorder';
import MysticShop from './components/MysticShop';
import SocialHub from './components/SocialHub';
import { AppTab, UserState, CustomAudio } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('home');
  const [isMember, setIsMember] = useState(true); // VIP status
  const [userState, setUserState] = useState<UserState>(() => {
    const saved = localStorage.getItem('luna_v8_final');
    return saved ? JSON.parse(saved) : {
      stardust: 3200,
      unlockedRingtones: ['classic'],
      activeRingtone: 'https://www.soundjay.com/buttons/beep-07a.mp3',
      bedtimeGoal: '22:45',
      friends: [
        { id: '1', name: 'Rafael', stardust: 2850, rank: 'Sleep King', isOnline: true, avatar: '👑' },
        { id: '2', name: 'Tassya', stardust: 2140, rank: 'Dreamer', isOnline: false, avatar: '🎀' },
        { id: '3', name: 'Dinda', stardust: 1620, rank: 'Star Seeker', isOnline: true, avatar: '🦊' }
      ],
      customRingtones: []
    };
  });

  useEffect(() => {
    localStorage.setItem('luna_v8_final', JSON.stringify(userState));
  }, [userState]);

  const updateStardust = (delta: number) => {
    setUserState(prev => ({ ...prev, stardust: Math.max(0, prev.stardust + delta) }));
  };

  const handleUnlock = (id: string, cost: number) => {
    if (userState.stardust >= cost) {
      setUserState(prev => ({
        ...prev,
        stardust: prev.stardust - cost,
        unlockedRingtones: [...prev.unlockedRingtones, id]
      }));
    }
  };

  const handleUpload = (name: string, url: string) => {
    if (userState.stardust >= 100) {
      const newAudio: CustomAudio = { id: Date.now().toString(), name, url };
      setUserState(prev => ({
        ...prev,
        stardust: prev.stardust - 100,
        customRingtones: [...prev.customRingtones, newAudio]
      }));
    } else {
      alert("星尘不足 (需要 100)");
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen relative pb-44 safe-pt">
      {/* 头部 */}
      <header className="px-10 pt-12 pb-10 flex justify-between items-center relative z-10">
        <div className="animate-in fade-in slide-in-from-left-4 duration-700">
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2 opacity-70">Luna 梦境架构</p>
          <h1 className="text-4xl font-fun font-bold text-slate-800 tracking-tight">嘿, Parker! 💤</h1>
        </div>
        
        <div 
          onClick={() => setIsMember(!isMember)}
          className={`flex flex-col items-end cursor-pointer transition-all hover:scale-105 active:scale-95 group animate-in fade-in slide-in-from-right-4 duration-700`}
        >
          <div className="bg-white px-5 py-3 rounded-[1.5rem] shadow-[0_10px_30px_-5px_rgba(0,0,0,0.08)] border border-slate-50 flex items-center gap-3">
             <span className="text-amber-500 font-black text-base drop-shadow-sm group-hover:animate-bounce">✦ {Math.floor(userState.stardust)}</span>
          </div>
          <div className={`mt-2 flex items-center gap-1.5 transition-opacity duration-500 ${isMember ? 'opacity-100' : 'opacity-30 grayscale'}`}>
            <span className="text-[8px] font-black text-pink-500 tracking-[0.2em] uppercase">VIP 会员</span>
            <span className="text-[10px]">✨</span>
          </div>
        </div>
      </header>

      <main className="px-6 relative z-10 space-y-8">
        {activeTab === 'home' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            <div className="glass-card p-10 bg-indigo-600 text-white border-0 shadow-[0_25px_60px_-15px_rgba(99,102,241,0.4)] relative overflow-hidden group hover:shadow-indigo-300/50 transition-all duration-500">
               <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="bg-white/20 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest backdrop-blur-md">专注时段</span>
                  </div>
                  <p className="text-3xl font-fun font-bold leading-tight">目标:<br/>在 {userState.bedtimeGoal} 前入睡</p>
               </div>
               <div className="absolute -bottom-14 -right-14 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-[2000ms]"></div>
               <div className="absolute top-6 right-8 text-5xl opacity-30 drop-shadow-lg group-hover:rotate-12 transition-transform">🌌</div>
            </div>

            <BedtimeMonitor 
              stardust={userState.stardust} 
              onUpdateStardust={updateStardust}
              activeRingtone={userState.activeRingtone}
            />
            
            <SleepRecorder isMember={isMember} />
          </div>
        )}

        {activeTab === 'mystic' && (
          <div className="animate-in fade-in slide-in-from-bottom-6 duration-700">
            <MysticShop 
              stardust={userState.stardust}
              unlocked={userState.unlockedRingtones}
              active={userState.activeRingtone}
              customRingtones={userState.customRingtones}
              onUnlock={handleUnlock}
              onSelect={(url) => setUserState(prev => ({ ...prev, activeRingtone: url }))}
              onUpload={handleUpload}
            />
          </div>
        )}

        {activeTab === 'social' && (
          <SocialHub friends={userState.friends} userStardust={userState.stardust} />
        )}

        {activeTab === 'stats' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
             <div className="px-2">
                <h2 className="text-3xl font-fun font-bold text-slate-800">洞察中心</h2>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">个人睡眠分析</p>
             </div>

             <div className="grid grid-cols-2 gap-6">
                <div className="glass-card p-8 flex flex-col items-center text-center group hover:border-indigo-200">
                   <div className="w-14 h-14 bg-indigo-50 rounded-3xl flex items-center justify-center text-2xl mb-4 text-indigo-500 group-hover:scale-110 transition-transform">🌙</div>
                   <span className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">效率</span>
                   <span className="text-3xl font-fun font-bold text-slate-800">97%</span>
                </div>
                <div className="glass-card p-8 flex flex-col items-center text-center group hover:border-pink-200">
                   <div className="w-14 h-14 bg-pink-50 rounded-3xl flex items-center justify-center text-2xl mb-4 text-pink-500 group-hover:scale-110 transition-transform">🔥</div>
                   <span className="text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em]">连续天数</span>
                   <span className="text-3xl font-fun font-bold text-slate-800">12天</span>
                </div>
             </div>

             <div className="glass-card p-10 relative overflow-hidden">
                <div className="flex justify-between items-center mb-10 relative z-10">
                  <p className="text-slate-800 font-bold text-lg">专注记录</p>
                  <span className="bg-indigo-50 text-indigo-500 text-[9px] font-black uppercase px-3 py-1.5 rounded-full tracking-wider">本周</span>
                </div>
                <div className="flex items-end justify-between h-44 gap-3 relative z-10">
                   {[40, 75, 55, 95, 60, 100, 70].map((h, i) => (
                      <div key={i} className="flex-1 bg-slate-50/80 rounded-2xl relative group h-full cursor-pointer">
                         <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-2xl transition-all duration-700 group-hover:brightness-110 shadow-lg" style={{ height: `${h}%` }}></div>
                         {h === 100 && <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] animate-bounce">🏆</span>}
                      </div>
                   ))}
                </div>
                <div className="flex justify-between mt-6 text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] px-1 relative z-10">
                   <span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span>
                </div>
             </div>
          </div>
        )}
      </main>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
