import { useQuery } from '@tanstack/react-query';
import { API_BASE } from '../lib/constants';

export function useMarkets() {
  return useQuery({
    queryKey: ['markets'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/markets`);
      return res.json();
    }
  });
}
