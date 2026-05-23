import { useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { io } from 'socket.io-client';
import { API_BASE } from '../lib/constants';
import { useSocketStore } from '../store/socketStore';
import { useMarketStore } from '../store/marketStore';
import { useUiStore } from '../store/uiStore';

export function useSocket() {
  const queryClient = useQueryClient();
  const setConnected = useSocketStore((s) => s.setConnected);
  const setOdds = useMarketStore((s) => s.setOdds);
  const setStatus = useMarketStore((s) => s.setStatus);
  const pushNotification = useUiStore((s) => s.pushNotification);

  useEffect(() => {
    const socket = io(API_BASE, { transports: ['websocket'] });
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on('market:oddsUpdate', (payload: { marketId: number; homeOdds: number; drawOdds: number; awayOdds: number; totalPool: string }) => {
      setOdds(payload.marketId, { home: payload.homeOdds, draw: payload.drawOdds, away: payload.awayOdds });
      queryClient.invalidateQueries({ queryKey: ['markets'] });
    });
    socket.on('market:locked', ({ marketId }) => {
      setStatus(marketId, 'LOCKED');
      queryClient.invalidateQueries({ queryKey: ['markets'] });
      pushNotification(`Market ${marketId} locked`);
    });
    socket.on('market:settled', ({ marketId }) => {
      setStatus(marketId, 'SETTLED');
      queryClient.invalidateQueries({ queryKey: ['markets'] });
      queryClient.invalidateQueries({ queryKey: ['predictions'] });
      pushNotification('Match settled! Check your predictions.');
    });
    socket.on('match:scoreUpdate', () => queryClient.invalidateQueries({ queryKey: ['matches'] }));
    socket.on('match:live', () => queryClient.invalidateQueries({ queryKey: ['matches'] }));
    socket.on('agent:prediction', () => {
      queryClient.invalidateQueries({ queryKey: ['agentPredictions'] });
      pushNotification('🤖 Agent prediction received');
    });
    socket.on('leaderboard:update', () => queryClient.invalidateQueries({ queryKey: ['leaderboard'] }));
    return () => socket.disconnect();
  }, [queryClient, pushNotification, setConnected, setOdds, setStatus]);
}
