import { useQuery } from '@tanstack/react-query';
import { API_BASE } from '../lib/constants';

export function useAgentPredictions() {
  return useQuery({
    queryKey: ['agentPredictions'],
    queryFn: async () => {
      const res = await fetch(`${API_BASE}/api/agent/predictions`);
      return res.json();
    }
  });
}
