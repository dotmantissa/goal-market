import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { API_BASE } from '../lib/constants';
import { useSocketStore } from '../store/socketStore';
import { useMarketStore } from '../store/marketStore';

export function useSocket() {
  const setConnected = useSocketStore((s) => s.setConnected);
  const setOdds = useMarketStore((s) => s.setOdds);

  useEffect(() => {
    const socket = io(API_BASE, { transports: ['websocket'] });
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('market:oddsUpdate', (payload: { marketId: number; homeOdds: number; drawOdds: number; awayOdds: number }) => {
      setOdds(payload.marketId, { home: payload.homeOdds, draw: payload.drawOdds, away: payload.awayOdds });
    });
    return () => socket.disconnect();
  }, [setConnected, setOdds]);
}
