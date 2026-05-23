import { Outlet, Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Menu } from 'lucide-react';
import logoMark from '../../assets/logo/logo-mark.svg';
import logoFull from '../../assets/logo/logo-full.svg';

export default function Layout() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-navy-mid bg-navy-dark">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
          <Link to="/" className="flex items-center gap-3 font-extrabold text-cream">
            <img src={logoMark} className="h-10 w-10" alt="GoalMarket" />
            <img src={logoFull} className="hidden h-10 md:block" alt="GoalMarket" />
          </Link>
          <div className="mx-4 hidden flex-1 overflow-hidden rounded-full border border-navy-mid px-4 py-2 font-mono text-sm text-cream-dim md:block">
            <div className="whitespace-nowrap [animation:marquee_18s_linear_infinite]">🇦🇷 ARG 2 — 1 FRA 🇫🇷 • 🇧🇷 BRA 0 — 0 ENG 🏴 •</div>
          </div>
          <nav className="ml-auto hidden items-center gap-4 md:flex">
            <Link to="/leaderboard">Leaderboard</Link>
            <Link to="/agent">Agent</Link>
            <Link to="/predictions">My Predictions</Link>
          </nav>
          <ConnectButton />
          <button className="md:hidden" aria-label="menu"><Menu /></button>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
