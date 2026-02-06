'use client';

import React from 'react';
import DataGrid from '@/components/DataGrid/DataGrid';
import { ColumnSchema, RowData } from '@/components/DataGrid/types';

// Demo Data for Landing Page
const DEMO_COLUMNS: ColumnSchema[] = [
  { id: 'symbol', title: 'Symbol', width: 100, sortable: true, pinned: 'left' },
  { id: 'name', title: 'Company Name', width: 220, sortable: true },
  { id: 'price', title: 'Price', width: 120, sortable: true, renderer: ({ value }) => <span className="font-mono">${String(value)}</span> },
  {
    id: 'change', title: 'Change %', width: 120, sortable: true, renderer: ({ value }) => {
      const v = Number(value);
      const isPos = v >= 0;
      return <span className={`${isPos ? 'text-green-500' : 'text-red-500'} font-medium`}>{isPos ? '+' : ''}{v}%</span>;
    }
  },
  { id: 'volume', title: 'Volume (M)', width: 150, sortable: true },
  { id: 'marketCap', title: 'Market Cap (B)', width: 150, sortable: true },
];

const GENERATE_ROWS = (start: number, count: number): RowData[] => {
  return Array.from({ length: count }, (_, i) => {
    const idx = start + i;
    return {
      id: String(idx),
      symbol: ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'NVDA', 'META', 'NFLX'][idx % 8],
      name: `Company ${idx}`,
      price: (Math.random() * 1000).toFixed(2),
      change: (Math.random() * 10 - 5).toFixed(2),
      volume: (Math.random() * 50).toFixed(1),
      marketCap: (Math.random() * 2000).toFixed(1),
    };
  });
};

export default function Home() {
  const [isMounted, setIsMounted] = React.useState(false);
  const [rows, setRows] = React.useState<RowData[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    setRows(GENERATE_ROWS(0, 50));
  }, []);

  const handleEndReached = () => {
    if (isLoading) return;
    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      setRows(prev => [...prev, ...GENERATE_ROWS(prev.length, 20)]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-blue-500/30">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-md" />
            <span className="font-bold text-lg tracking-tight">DataGrid<span className="text-blue-500">Pro</span></span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#demo" className="hover:text-white transition-colors">Live Demo</a>
            <a
              href="https://github.com"
              target="_blank"
              className="bg-white text-black px-4 py-2 rounded-full hover:bg-zinc-200 transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-blue-400 mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            v2.0 Now Available
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            The Last Data Grid <br /> You&apos;ll Ever Need.
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Built for performance. Engineered for accessibility.
            Manage 50,000+ rows with steady 60 FPS scrolling, full keyboard control,
            and enterprise-grade reliability.
          </p>

          <div className="flex items-center justify-center gap-4">
            <a
              href="#demo"
              className="h-12 px-8 flex items-center justify-center bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-semibold transition-all shadow-[0_0_20px_-5px_rgba(37,99,235,0.5)]"
            >
              Try Live Demo
            </a>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-24 bg-zinc-900/50 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <FeatureCard
              icon="⚡"
              title="Hyper Performance"
              desc="Virtualization engine capable of handling 50k+ rows without dropping frames."
            />
            <FeatureCard
              icon="⌨️"
              title="Keyboard First"
              desc="Arrow key navigation, Excel-like editing, and full ARIA support out of the box."
            />
            <FeatureCard
              icon="📌"
              title="Pinned Columns"
              desc="Freeze columns to the left or right. Keep context while scrolling horizontally."
            />
            <FeatureCard
              icon="🛡️"
              title="Validation & Undo"
              desc="Built-in async validation with optimistic UI and robust undo/redo stack."
            />
          </div>
        </div>
      </section>

      {/* Live Demo Section */}
      <section id="demo" className="py-24 px-6 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Live Interactive Demo</h2>
            <p className="text-zinc-400">Try sorting, scrolling, and resizing columns below.</p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-2 shadow-2xl backdrop-blur-sm overflow-hidden ring-1 ring-white/10">
            <div className="bg-white rounded-lg overflow-hidden text-black">
              {/* Client-only render to avoid hydration mismatch with random data */}
              {isMounted && (
                <DataGrid
                  columns={DEMO_COLUMNS}
                  data={rows}
                  height={500}
                  width={1150} // Approximate, ideally responsive wrapper
                  loading={isLoading}
                  onEndReached={handleEndReached}
                />
              )}
            </div>
          </div>

          <div className="mt-8 flex justify-center gap-8 text-sm text-zinc-500 font-mono">
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs border border-white/10">↑↓←→</kbd> Navigate
            </span>
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs border border-white/10">F2 / Enter</kbd> Edit
            </span>
            <span className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs border border-white/10">⌘Z</kbd> Undo
            </span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="py-12 border-t border-white/5 text-center text-zinc-500 text-sm">
        <p>© 2026 DataGridPro. Developed with strict adherence to quality.</p>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-colors group">
      <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition-all">{icon}</div>
      <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
      <p className="text-zinc-400 leading-relaxed">{desc}</p>
    </div>
  );
}
