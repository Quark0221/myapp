
export interface SleepLog {
  id: string;
  startTime: number;
  endTime?: number;
  duration?: number;
  quality: number;
  soundsDetected: number;
}

export type AppTab = 'home' | 'mystic' | 'social' | 'stats';

export interface Friend {
  id: string;
  name: string;
  avatar: string;
  stardust: number;
  rank: string;
  isOnline: boolean;
}

export interface CustomAudio {
  id: string;
  name: string;
  url: string;
}

export interface UserState {
  stardust: number;
  unlockedRingtones: string[];
  activeRingtone: string;
  bedtimeGoal: string;
  friends: Friend[];
  customRingtones: CustomAudio[];
}
