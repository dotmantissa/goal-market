import { create } from 'zustand';

type MarketState = {
  liveOdds: Record<number, { home: number; draw: number; away: number }>;
  statuses: Record<number, string>;
  setOdds: (marketId: number, odds: { home: number; draw: number; away: number }) => void;
  setStatus: (marketId: number, status: string) => void;
};

export const useMarketStore = create<MarketState>((set) => ({
  liveOdds: {},
  statuses: {},
  setOdds: (marketId, odds) => set((s) => ({ liveOdds: { ...s.liveOdds, [marketId]: odds } })),
  setStatus: (marketId, status) => set((s) => ({ statuses: { ...s.statuses, [marketId]: status } }))
}));
