import { useQuery } from '@tanstack/react-query';
import { API_BASE } from '../lib/constants';

export function useMarket(marketId?: string) {
  return useQuery({
    queryKey: ['market', marketId],
    enabled: Boolean(marketId),
    queryFn: async () => {
      const [matchRes, oddsRes] = await Promise.all([
        fetch(`${API_BASE}/api/matches/${marketId}`),
        fetch(`${API_BASE}/api/markets/${marketId}/odds`)
      ]);
      const match = await matchRes.json();
      const odds = oddsRes.ok ? await oddsRes.json() : { odds: null };
      return { match: match.match, odds: odds.odds };
    }
  });
}
