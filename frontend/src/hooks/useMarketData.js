import { useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export function useMarketData() {
  const [markets, setMarkets] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await fetch(`${API}/state`);
        const json = await res.json();
        if (!mounted) return;
        setMarkets(json.markets || []);
        setLeaderboard(json.leaderboard || []);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    const es = new EventSource(`${API}/events`);
    es.onmessage = (event) => {
      const payload = JSON.parse(event.data);
      if (payload.type === "state") {
        setMarkets(payload.markets);
        setLeaderboard(payload.leaderboard);
      }
    };
    return () => {
      mounted = false;
      es.close();
    };
  }, []);

  return useMemo(() => ({ markets, leaderboard, loading }), [markets, leaderboard, loading]);
}
