import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BLACKSTONEX_URL } from '../data/brandData';

export const Navbar: React.FC = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-[#5B1291]/25 bg-[#020104]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#F6F2FA] whitespace-nowrap shrink-0 transition-colors hover:text-[#D99B26]"
        >
          Kng Jehu
        </a>

        <nav className="hidden sm:flex items-center gap-6 text-xs font-medium tracking-wide text-[#F6F2FA]/70">
          <a
            href="#top"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Profile
          </a>
          <a
            href="#trading-desk"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Trading Links
          </a>
          <a
            href="#channels"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            Socials
          </a>
        </nav>

        <a
          href={BLACKSTONEX_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold-external inline-flex items-center justify-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D99B26]"
        >
          <span>BlackstoneX Labs</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
};
