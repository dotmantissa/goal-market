import { motion } from 'framer-motion';
import MarketCard from '../components/markets/MarketCard';
import { useMarkets } from '../hooks/useMarkets';
import { useSocket } from '../hooks/useSocket';

export default function Markets() {
  useSocket();
  const { data } = useMarkets();
  const markets = data?.markets ?? [];

  return (
    <motion.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-extrabold">Markets</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {markets.map((market: any) => <MarketCard key={market.id} market={market} />)}
      </div>
    </motion.main>
  );
}
