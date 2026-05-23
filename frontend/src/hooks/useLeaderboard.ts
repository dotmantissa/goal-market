import { useQuery } from '@tanstack/react-query';
import { API_BASE } from '../lib/constants';

export function useLeaderboard() {
  return useQuery({
    queryKey: ['leaderboard'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/leaderboard`);
      return res.json();
    }
  });
}
