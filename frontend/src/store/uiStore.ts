import { create } from 'zustand';

export const useUiStore = create<{ notifications: string[]; pushNotification: (msg: string) => void }>((set) => ({
  notifications: [],
  pushNotification: (msg) => set((s) => ({ notifications: [...s.notifications, msg] }))
}));
