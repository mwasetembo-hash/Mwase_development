import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowDown,
  ArrowUp,
  Bell,
  BookOpen,
  CandlestickChart,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Clock3,
  Crosshair,
  DollarSign,
  Eye,
  Globe2,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  MoveUpRight,
  PanelLeftClose,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  TrendingUp,
  Wallet,
  X,
  Zap,
} from 'lucide-react';

type MarketGroup = 'Forex' | 'Metals' | 'Indices' | 'Crypto' | 'Commodities';
type Direction = 'up' | 'down';

type Instrument = {
  symbol: string;
  name: string;
  group: MarketGroup;
  price: number;
  change: number;
  decimals: number;
  spark: number[];
  favorite?: boolean;
};

const initialInstruments: Instrument[] = [
  { symbol: 'EURUSD', name: 'Euro / US Dollar', group: 'Forex', price: 1.08462, change: 0.42, decimals: 5, spark: [30, 32, 28, 34, 38, 36, 41, 44, 43, 48, 50], favorite: true },
  { symbol: 'GBPUSD', name: 'British Pound / US Dollar', group: 'Forex', price: 1.27184, change: -0.18, decimals: 5, spark: [50, 48, 52, 47, 44, 46, 42, 43, 39, 40, 36], favorite: true },
  { symbol: 'USDJPY', name: 'US Dollar / Japanese Yen', group: 'Forex', price: 156.842, change: 0.27, decimals: 3, spark: [29, 33, 31, 36, 35, 39, 38, 42, 45, 43, 47] },
  { symbol: 'AUDUSD', name: 'Australian Dollar / US Dollar', group: 'Forex', price: 0.65124, change: -0.36, decimals: 5, spark: [46, 48, 45, 43, 44, 40, 42, 38, 36, 37, 33] },
  { symbol: 'XAUUSD', name: 'Gold / US Dollar', group: 'Metals', price: 2324.58, change: 1.16, decimals: 2, spark: [34, 32, 36, 35, 39, 42, 40, 45, 47, 46, 52], favorite: true },
  { symbol: 'XAGUSD', name: 'Silver / US Dollar', group: 'Metals', price: 29.481, change: 0.74, decimals: 3, spark: [30, 31, 29, 34, 33, 36, 38, 37, 40, 44, 43] },
  { symbol: 'US30', name: 'Dow Jones 30', group: 'Indices', price: 39184.2, change: -0.22, decimals: 1, spark: [52, 49, 50, 46, 48, 44, 42, 43, 40, 37, 39] },
  { symbol: 'NAS100', name: 'Nasdaq 100', group: 'Indices', price: 18462.75, change: 0.86, decimals: 2, spark: [26, 28, 30, 29, 35, 34, 39, 42, 41, 48, 53], favorite: true },
  { symbol: 'SPX500', name: 'S&P 500', group: 'Indices', price: 5321.41, change: 0.49, decimals: 2, spark: [32, 35, 33, 38, 40, 39, 43, 45, 44, 47, 50] },
  { symbol: 'BTCUSD', name: 'Bitcoin / US Dollar', group: 'Crypto', price: 68412.6, change: 2.38, decimals: 1, spark: [25, 27, 26, 32, 31, 36, 34, 41, 43, 47, 52] },
  { symbol: 'ETHUSD', name: 'Ethereum / US Dollar', group: 'Crypto', price: 3764.92, change: -1.08, decimals: 2, spark: [50, 47, 49, 45, 44, 41, 43, 38, 39, 35, 33] },
  { symbol: 'USOIL', name: 'WTI Crude Oil', group: 'Commodities', price: 78.36, change: -0.58, decimals: 2, spark: [47, 45, 46, 42, 44, 40, 39, 37, 38, 35, 34] },
];

const groupTabs: Array<'All' | MarketGroup> = ['All', 'Forex', 'Metals', 'Indices', 'Crypto', 'Commodities'];
const timeframes = ['1m', '5m', '15m', '1h', '4h', '1D'];

const formatPrice = (value: number, decimals: number): string => value.toFixed(decimals);
const formatChange = (value: number): string => `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;

function Sparkline({ points, positive }: { points: number[]; positive: boolean }) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const coords = points.map((point: number, index: number) => `${(index / (points.length - 1)) * 100},${34 - ((point - min) / range) * 28}`);
  return (
    <svg className="sparkline" viewBox="0 0 100 36" preserveAspectRatio="none" aria-hidden="true">
      <polyline points={coords.join(' ')} fill="none" stroke={positive ? '#62e6ac' : '#fa6b85'} strokeWidth="2.1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function MarketChart({ instrument, direction }: { instrument: Instrument; direction: Direction }) {
  const seed = instrument.spark;
  const wave = useMemo(() => Array.from({ length: 44 }, (_: undefined, index: number) => {
    const source = seed[index % seed.length];
    const drift = direction === 'up' ? index * 0.17 : -index * 0.14;
    return source + Math.sin(index * 1.7) * 2.4 + drift;
  }), [direction, seed]);
  const min = Math.min(...wave) - 4;
  const max = Math.max(...wave) + 4;
  const y = (value: number): number => 286 - ((value - min) / (max - min)) * 224;
  const line = wave.map((value: number, index: number) => `${index * 2.3 + 2},${y(value)}`).join(' ');
  const area = `2,302 ${line} 101,302`;
  const accent = direction === 'up' ? '#5de5a5' : '#f36b85';
  const secondary = direction === 'up' ? '#1d7d6b' : '#9e405c';
  const lastX = 2 + (wave.length - 1) * 2.3;
  const lastY = y(wave[wave.length - 1]);

  return (
    <div className="chart-canvas">
      <div className="chart-grid" />
      <div className="chart-labels chart-labels-y">
        <span>{formatPrice(instrument.price * 1.012, instrument.decimals)}</span>
        <span>{formatPrice(instrument.price * 1.006, instrument.decimals)}</span>
        <span>{formatPrice(instrument.price, instrument.decimals)}</span>
        <span>{formatPrice(instrument.price * 0.994, instrument.decimals)}</span>
        <span>{formatPrice(instrument.price * 0.988, instrument.decimals)}</span>
      </div>
      <div className="chart-labels chart-labels-x"><span>08:00</span><span>10:00</span><span>12:00</span><span>14:00</span><span>Now</span></div>
      <svg className="market-svg" viewBox="0 0 104 310" preserveAspectRatio="none" aria-label={`${instrument.symbol} live chart`}>
        <defs>
          <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity=".2" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="1.4" result="coloredBlur" /><feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        <polygon points={area} fill="url(#areaFill)" />
        <polyline points={line} fill="none" stroke={secondary} strokeWidth=".78" opacity=".52" vectorEffect="non-scaling-stroke" />
        <polyline points={line} fill="none" stroke={accent} strokeWidth="1.8" filter="url(#glow)" vectorEffect="non-scaling-stroke" />
        <line x1={lastX} x2={lastX} y1={lastY} y2="302" stroke={accent} opacity=".25" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
        <circle cx={lastX} cy={lastY} r="2.6" fill={accent} filter="url(#glow)" />
      </svg>
      <div className="chart-price-tag" style={{ top: `${(lastY / 310) * 100}%`, borderColor: accent, color: accent }}>{formatPrice(instrument.price, instrument.decimals)}</div>
      <div className="chart-crosshair"><Crosshair size={15} /></div>
      <div className="chart-watermark">PHOENIX / PULSE</div>
    </div>
  );
}

function App() {
  const [instruments, setInstruments] = useState<Instrument[]>(initialInstruments);
  const [selectedSymbol, setSelectedSymbol] = useState('EURUSD');
  const [activeGroup, setActiveGroup] = useState<'All' | MarketGroup>('All');
  const [query, setQuery] = useState('');
  const [timeframe, setTimeframe] = useState('15m');
  const [live, setLive] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [orderSide, setOrderSide] = useState<'buy' | 'sell'>('buy');
  const [orderSize, setOrderSize] = useState('0.10');
  const [toast, setToast] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const selected = instruments.find((instrument: Instrument) => instrument.symbol === selectedSymbol) ?? instruments[0];
  const direction: Direction = selected.change >= 0 ? 'up' : 'down';
  const filtered = instruments.filter((instrument: Instrument) => {
    const matchesGroup = activeGroup === 'All' || instrument.group === activeGroup;
    const matchesQuery = `${instrument.symbol} ${instrument.name}`.toLowerCase().includes(query.toLowerCase());
    const matchesFavorite = !favoritesOnly || instrument.favorite;
    return matchesGroup && matchesQuery && matchesFavorite;
  });

  useEffect(() => {
    if (!live) return undefined;
    const interval = window.setInterval(() => {
      setInstruments((current: Instrument[]) => current.map((instrument: Instrument) => {
        const movement = (Math.random() - 0.46) * (instrument.price * 0.00014);
        const nextPrice = instrument.price + movement;
        const nextSpark = [...instrument.spark.slice(1), instrument.spark[instrument.spark.length - 1] + (movement > 0 ? 1.3 : -1.1) + (Math.random() - 0.5) * 1.4];
        return { ...instrument, price: nextPrice, change: instrument.change + (movement / instrument.price) * 10, spark: nextSpark };
      }));
    }, 1800);
    return () => window.clearInterval(interval);
  }, [live]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const executeOrder = (): void => {
    setToast(`${orderSide === 'buy' ? 'Buy' : 'Sell'} order staged for ${orderSize} lots of ${selected.symbol}`);
  };

  const toggleFavorite = (symbol: string): void => {
    setInstruments((current: Instrument[]) => current.map((instrument: Instrument) => instrument.symbol === symbol ? { ...instrument, favorite: !instrument.favorite } : instrument));
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark"><Activity size={18} strokeWidth={2.5} /></div>
          <div><p className="brand-name">PHOENIX<span>/</span>PULSE</p><p className="brand-caption">MARKET INTELLIGENCE</p></div>
        </div>
        <div className="topbar-market"><span className="live-dot" /> Global markets <span className="topbar-separator">·</span> Wednesday, 18 Jun 2025 <Clock3 size={13} /></div>
        <div className="topbar-actions"><button className="icon-button"><Bell size={18} /><span className="notification-dot" /></button><button className="avatar">MP</button><button className="mobile-menu" onClick={() => setSidebarOpen(!sidebarOpen)}><Menu size={21} /></button></div>
      </header>

      <aside className={`sidebar ${sidebarOpen ? 'is-open' : 'is-closed'}`}>
        <nav className="main-nav">
          <p className="nav-label">Workspace</p>
          <button className="nav-item active"><LayoutDashboard size={17} /> Overview <span className="nav-ping" /></button>
          <button className="nav-item"><CandlestickChart size={17} /> Charts</button>
          <button className="nav-item"><Wallet size={17} /> Portfolio <span className="nav-count">3</span></button>
          <button className="nav-item"><BookOpen size={17} /> Market journal</button>
          <p className="nav-label nav-label-spaced">Markets</p>
          <button className="nav-item"><Globe2 size={17} /> Market explorer <MoveUpRight size={13} className="nav-external" /></button>
          <button className="nav-item"><Zap size={17} /> Pulse signals <span className="signal-badge">8</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="connection-card"><span className="live-dot" /><div><p>Market feed</p><strong>Connected</strong></div><SlidersHorizontal size={15} /></div>
          <button className="nav-item"><Settings2 size={17} /> Preferences</button>
          <button className="nav-item"><CircleHelp size={17} /> Help center</button>
          <button className="collapse-sidebar" onClick={() => setSidebarOpen(!sidebarOpen)}>{sidebarOpen ? <PanelLeftClose size={17} /> : <ChevronRight size={17} />}<span>{sidebarOpen ? 'Collapse panel' : 'Expand panel'}</span></button>
        </div>
      </aside>

      <main className={`main-content ${sidebarOpen ? 'with-sidebar' : 'full-width'}`}>
        <section className="page-heading">
          <div><div className="eyebrow"><span className="eyebrow-line" /> LIVE MARKET DESK</div><h1>Good afternoon, <span>Marcus.</span></h1><p>Track momentum across global markets with a clear view of what is moving now.</p></div>
          <div className="heading-actions"><button className="quiet-button"><Plus size={16} /> Add watchlist</button><button className={`live-toggle ${live ? 'on' : ''}`} onClick={() => setLive(!live)}><span className="toggle-knob" /> {live ? 'Live feed' : 'Paused'}</button></div>
        </section>

        <section className="stat-grid">
          <div className="stat-card"><div className="stat-card-top"><span>Market sentiment</span><ShieldCheck size={16} /></div><div className="stat-value">Bullish <span className="sentiment-dot" /></div><div className="stat-foot"><span className="up-text"><ArrowUp size={13} /> 68% buy pressure</span><span className="stat-note">across 428 assets</span></div></div>
          <div className="stat-card"><div className="stat-card-top"><span>Pulse index</span><Activity size={16} /></div><div className="stat-value">78.4 <span className="stat-unit">/ 100</span></div><div className="stat-foot"><span className="up-text"><TrendingUp size={13} /> +6.2 today</span><span className="stat-note">strong momentum</span></div></div>
          <div className="stat-card"><div className="stat-card-top"><span>Open positions</span><Eye size={16} /></div><div className="stat-value">03 <span className="stat-unit">active</span></div><div className="stat-foot"><span className="up-text">+$428.60</span><span className="stat-note">floating P&amp;L</span></div></div>
          <div className="stat-card stat-card-accent"><div className="stat-card-top"><span>Next event</span><Bell size={16} /></div><div className="stat-value">US Retail Sales</div><div className="stat-foot"><span className="event-time"><Clock3 size={13} /> in 01h 42m</span><span className="stat-note">high impact</span></div></div>
        </section>

        <section className="workspace-grid">
          <div className="chart-panel panel">
            <div className="panel-header chart-header"><div className="instrument-heading"><div className={`instrument-icon ${direction}`}><DollarSign size={17} /></div><div><div className="symbol-row"><h2>{selected.symbol}</h2><span className="market-status">FOREX</span><button className="star-button" onClick={() => toggleFavorite(selected.symbol)}>{selected.favorite ? <Star size={15} fill="currentColor" /> : <Star size={15} />}</button></div><p>{selected.name}</p></div></div><div className="chart-price"><strong>{formatPrice(selected.price, selected.decimals)}</strong><span className={direction === 'up' ? 'up-text' : 'down-text'}>{direction === 'up' ? <ArrowUp size={13} /> : <ArrowDown size={13} />} {formatChange(selected.change)}</span></div></div>
            <div className="chart-toolbar"><div className="timeframes">{timeframes.map((frame: string) => <button key={frame} className={timeframe === frame ? 'selected' : ''} onClick={() => setTimeframe(frame)}>{frame}</button>)}</div><div className="chart-tools"><button><Crosshair size={15} /></button><button><SlidersHorizontal size={15} /></button><button><MoreHorizontal size={16} /></button></div></div>
            <MarketChart instrument={selected} direction={direction} />
            <div className="chart-footer"><span><span className="status-pulse" /> Streaming live ticks</span><span>Spread <strong>0.8</strong></span><span>Vol. <strong>1.42B</strong></span><span className="footer-right">Last update 14:32:08 UTC</span></div>
          </div>

          <div className="order-panel panel"><div className="panel-header compact-header"><div><p className="panel-kicker">QUICK TRADE</p><h2>Place an order</h2></div><button className="icon-button small"><MoreHorizontal size={17} /></button></div><div className="order-symbol"><div className="mini-symbol">{selected.symbol.slice(0, 2)}</div><div><strong>{selected.symbol}</strong><span>Market order</span></div><ChevronDown size={16} /></div><div className="side-switch"><button className={orderSide === 'buy' ? 'buy active' : 'buy'} onClick={() => setOrderSide('buy')}>Buy <span>{formatPrice(selected.price + selected.price * 0.00008, selected.decimals)}</span></button><button className={orderSide === 'sell' ? 'sell active' : 'sell'} onClick={() => setOrderSide('sell')}>Sell <span>{formatPrice(selected.price - selected.price * 0.00008, selected.decimals)}</span></button></div><label className="field-label">Position size <span>Lots</span></label><div className="input-shell"><input value={orderSize} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setOrderSize(event.target.value)} inputMode="decimal" /><span>LOTS</span></div><div className="order-range"><span>0.01</span><input type="range" min="0.01" max="2" step="0.01" value={Number(orderSize) || 0.1} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setOrderSize(event.target.value)} /><span>2.00</span></div><div className="order-details"><div><span>Margin required</span><strong>$108.46</strong></div><div><span>Estimated fee</span><strong>$0.00</strong></div><div><span>Risk / reward</span><strong>1 : 2.4</strong></div></div><button className={`order-button ${orderSide}`} onClick={executeOrder}>{orderSide === 'buy' ? <ArrowUp size={17} /> : <ArrowDown size={17} />} {orderSide === 'buy' ? 'Buy' : 'Sell'} {selected.symbol}</button><p className="order-disclaimer"><ShieldCheck size={13} /> Demo execution · No real funds at risk</p></div>
        </section>

        <section className="market-list-panel panel"><div className="panel-header market-list-header"><div><p className="panel-kicker">MARKET SCANNER</p><h2>All instruments <span>{instruments.length * 8 + 332}</span></h2></div><div className="market-controls"><button className={`filter-button ${favoritesOnly ? 'selected' : ''}`} onClick={() => setFavoritesOnly(!favoritesOnly)}><Star size={14} fill={favoritesOnly ? 'currentColor' : 'none'} /> Watchlist</button><div className="search-box"><Search size={15} /><input placeholder="Search markets" value={query} onChange={(event: React.ChangeEvent<HTMLInputElement>) => setQuery(event.target.value)} />{query && <button onClick={() => setQuery('')}><X size={14} /></button>}</div></div></div><div className="market-tabs">{groupTabs.map((group: 'All' | MarketGroup) => <button key={group} className={activeGroup === group ? 'active' : ''} onClick={() => setActiveGroup(group)}>{group}{group !== 'All' && <span>{instruments.filter((instrument: Instrument) => instrument.group === group).length}</span>}</button>)}</div><div className="market-table"><div className="table-row table-head"><span>Instrument</span><span>Last price</span><span>24h change</span><span>Trend</span><span>Signal</span><span /></div>{filtered.map((instrument: Instrument) => <button className={`table-row ${instrument.symbol === selected.symbol ? 'selected' : ''}`} key={instrument.symbol} onClick={() => setSelectedSymbol(instrument.symbol)}><span className="table-instrument"><span className={`ticker ${instrument.group.toLowerCase()}`}>{instrument.symbol.slice(0, 2)}</span><span><strong>{instrument.symbol}</strong><small>{instrument.name}</small></span></span><strong className="table-price">{formatPrice(instrument.price, instrument.decimals)}</strong><span className={instrument.change >= 0 ? 'up-text table-change' : 'down-text table-change'}>{instrument.change >= 0 ? <ArrowUp size={13} /> : <ArrowDown size={13} />}{formatChange(instrument.change)}</span><span className="table-spark"><Sparkline points={instrument.spark} positive={instrument.change >= 0} /></span><span className={`signal-chip ${instrument.change >= 0 ? 'positive' : 'negative'}`}>{instrument.change >= 0 ? 'Bullish' : 'Bearish'}</span><span className="row-actions"><button onClick={(event: React.MouseEvent<HTMLButtonElement>) => { event.stopPropagation(); toggleFavorite(instrument.symbol); }}>{instrument.favorite ? <Star size={15} fill="currentColor" /> : <Star size={15} />}</button><ChevronRight size={16} /></span></button>)}{filtered.length === 0 && <div className="empty-state"><Search size={22} /><strong>No instruments found</strong><span>Try another symbol or clear your filters.</span></div>}</div><div className="market-list-footer"><span><span className="status-pulse" /> Prices update automatically</span><button>View full market explorer <MoveUpRight size={14} /></button></div></section>
      </main>

      {toast && <div className="toast"><span className="toast-icon"><CheckIcon /></span><span>{toast}</span></div>}
    </div>
  );
}

function CheckIcon() {
  return <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M3.2 7.7 6 10.4 11.8 4.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export default App;
