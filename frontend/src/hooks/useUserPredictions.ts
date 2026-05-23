import { useQuery } from '@tanstack/react-query';
import { API_BASE } from '../lib/constants';

export function useUserPredictions(address?: string) {
  return useQuery({
    queryKey: ['predictions', address],
    enabled: Boolean(address),
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/predictions/user/${address}`);
      return res.json();
    }
  });
}
