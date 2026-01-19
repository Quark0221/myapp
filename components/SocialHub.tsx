
import React from 'react';
import { Friend } from '../types';

interface Props {
  friends: Friend[];
  userStardust: number;
}

const SocialHub: React.FC<Props> = ({ friends, userStardust }) => {
  const leaderboard = [...friends, { 
    id: 'self', 
    name: '我', 
    stardust: userStardust, 
    rank: '追星者', 
    isOnline: true, 
    avatar: '🐱' 
  }].sort((a, b) => b.stardust - a.stardust);

  const topThree = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  const rankTranslations: Record<string, string> = {
    'Sleep King': '睡眠之王',
    'Dreamer': '追梦人',
    'Star Seeker': '寻星者',
    'Star Gazer': '追星者'
  };

  return (
    <div className="space-y-10">
      <header className="px-2">
        <h2 className="text-3xl font-fun font-bold text-slate-800">排行榜</h2>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">与好友一起好眠</p>
      </header>

      {/* 领奖台 */}
      <div className="flex justify-center items-end gap-3 py-6 px-2 h-64">
        {/* Rank 2 */}
        {topThree[1] && (
          <div className="flex flex-col items-center flex-1">
            <div className="text-3xl mb-2 drop-shadow-md">{topThree[1].avatar}</div>
            <div className="bg-indigo-400 w-full h-28 rounded-t-3xl flex flex-col items-center justify-center text-white border-t-4 border-indigo-300">
              <span className="text-[10px] font-bold uppercase truncate px-2">{topThree[1].name}</span>
              <span className="text-3xl font-black">2</span>
            </div>
          </div>
        )}
        {/* Rank 1 */}
        {topThree[0] && (
          <div className="flex flex-col items-center flex-1 -mt-10">
            <div className="relative mb-3">
               <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-3xl animate-bounce">👑</span>
               <div className="text-5xl drop-shadow-xl">{topThree[0].avatar}</div>
            </div>
            <div className="bg-indigo-600 w-full h-40 rounded-t-3xl flex flex-col items-center justify-center text-white border-t-4 border-indigo-400 shadow-xl relative">
              <span className="text-xs font-black uppercase truncate px-2">{topThree[0].name}</span>
              <span className="text-5xl font-black">1</span>
            </div>
          </div>
        )}
        {/* Rank 3 */}
        {topThree[2] && (
          <div className="flex flex-col items-center flex-1">
            <div className="text-3xl mb-2 drop-shadow-md">{topThree[2].avatar}</div>
            <div className="bg-indigo-300 w-full h-24 rounded-t-3xl flex flex-col items-center justify-center text-white border-t-4 border-indigo-200">
              <span className="text-[10px] font-bold uppercase truncate px-2">{topThree[2].name}</span>
              <span className="text-3xl font-black">3</span>
            </div>
          </div>
        )}
      </div>

      <div className="glass-card overflow-hidden">
        {leaderboard.map((f, idx) => (
          <div 
            key={f.id} 
            className={`flex items-center justify-between p-6 border-b border-slate-50 last:border-0 ${f.id === 'self' ? 'bg-indigo-50/50' : ''}`}
          >
            <div className="flex items-center gap-5">
              <span className={`text-sm font-black w-6 ${idx < 3 ? 'text-indigo-500' : 'text-slate-300'}`}>
                {idx + 1}
              </span>
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-xl shadow-sm border border-slate-50">
                {f.avatar}
              </div>
              <div>
                <p className="font-bold text-slate-800 text-sm">{f.name}</p>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{rankTranslations[f.rank] || f.rank}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-black text-indigo-600">✦ {Math.floor(f.stardust)}</p>
              <p className="text-[9px] text-slate-400 font-bold uppercase">星尘点数</p>
            </div>
          </div>
        ))}
      </div>

      <button className="w-full btn-vibrant py-5 text-sm uppercase tracking-[0.2em] shadow-lg shadow-indigo-100">
        挑战好友
      </button>
    </div>
  );
};

export default SocialHub;
