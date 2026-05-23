import { Outlet, Link } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Menu } from 'lucide-react';
import Button from '../ui/Button';
import Ticker from '../ui/Ticker';
import Footer from './Footer';
import logoFull from '../../assets/logo/logo-full.svg';

export default function Layout() {
  const addXLayer = async () => {
    const ethereum = (window as any).ethereum;
    if (!ethereum) return;
    await ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [{
        chainId: '0xc3',
        chainName: 'X Layer Testnet',
        nativeCurrency: { name: 'OKB', symbol: 'OKB', decimals: 18 },
        rpcUrls: ['https://testrpc.xlayer.tech'],
        blockExplorerUrls: ['https://www.oklink.com/xlayer-test']
      }]
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-20 border-b border-navy-mid bg-navy-dark">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">
          <Link to="/" className="flex items-center gap-3 font-extrabold text-cream">
            <img src={logoFull} className="hidden h-10 md:block" alt="GoalMarket" />
          </Link>
          <div className="mx-4 hidden flex-1 overflow-hidden rounded-full border border-navy-mid px-4 py-2 md:block">
            <Ticker items={['🇦🇷 ARG 2 — 1 FRA 🇫🇷', '🇧🇷 BRA 0 — 0 ENG 🏴']} />
          </div>
          <nav className="ml-auto hidden items-center gap-4 md:flex">
            <Link className="rounded px-2 py-1 hover:bg-navy-mid/40" to="/leaderboard">Leaderboard</Link>
            <Link className="rounded px-2 py-1 hover:bg-navy-mid/40" to="/agent">Agent</Link>
            <Link className="rounded px-2 py-1 hover:bg-navy-mid/40" to="/predictions">My Predictions</Link>
          </nav>
          <Button variant="ghost" className="hidden text-xs md:inline-flex" onClick={addXLayer}>Add X Layer</Button>
          <ConnectButton />
          <button className="md:hidden" aria-label="menu"><Menu /></button>
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
