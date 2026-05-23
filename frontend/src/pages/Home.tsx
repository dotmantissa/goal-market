import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import MarketCard from '../components/markets/MarketCard';
import AgentCard from '../components/agent/AgentCard';
import { useMarkets } from '../hooks/useMarkets';
import { useSocket } from '../hooks/useSocket';

export default function Home() {
  useSocket();
  const { data } = useMarkets();
  const markets = data?.markets ?? [];

  return (
    <motion.main initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="mx-auto max-w-7xl px-4 py-8">
      <section className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="text-5xl font-extrabold leading-none text-cream md:text-7xl">
            <div>PREDICT.</div>
            <div className="text-teal">STAKE.</div>
            <div>WIN.</div>
          </div>
          <p className="mt-6 max-w-xl text-lg text-cream-dim">The AI-powered World Cup prediction market on X Layer. Stake OKB, follow the AI agent, climb the leaderboard.</p>
        </div>
        <Card className="p-5">
          <div className="text-sm uppercase tracking-[0.3em] text-teal">Latest Agent Prediction</div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="text-2xl font-extrabold">HOME WIN</div>
              <p className="mt-3 text-cream-dim">Market pressure and recent form favor the home side.</p>
            </div>
            <AgentCard confidence={73} />
          </div>
        </Card>
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2 text-xl font-bold"><span className="h-2 w-2 animate-[livePulse_2s_ease-in-out_infinite] rounded-full bg-danger" /> LIVE MARKETS</div>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.05 } }, hidden: {} }}
          className="grid gap-4 md:grid-cols-3"
        >
          {markets.map((m: any) => (
            <motion.div key={m.id} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
              <MarketCard market={m} />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </motion.main>
  );
}
