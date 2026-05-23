import { create } from 'zustand';

export const useSocketStore = create<{ connected: boolean; setConnected: (value: boolean) => void }>((set) => ({
  connected: false,
  setConnected: (connected) => set({ connected })
}));
