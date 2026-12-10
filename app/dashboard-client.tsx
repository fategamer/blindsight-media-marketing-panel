"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Check, ChevronDown, CircleHelp, LogOut,
  Command, CreditCard, Download, Eye, Gauge, Headphones, LayoutDashboard,
  Megaphone, Menu, MessageSquare, Plus, Search, Settings, ShieldCheck,
  ShoppingBag, Users, Wallet, X, Zap
} from "lucide-react";

type Service = { id: string; name: string; category: string; description: string; price: number; unit: string; tag: string };

const services: Service[] = [
  { id: "SVC-001", name: "YouTube channel strategy", category: "YouTube", description: "Channel audit, positioning, content roadmap and audience development plan.", price: 4500, unit: "per audit", tag: "Strategy" },
  { id: "SVC-002", name: "YouTube video promotion", category: "YouTube", description: "Managed promotional campaign using compliant advertising placements.", price: 2500, unit: "per campaign", tag: "Campaign" },
  { id: "SVC-003", name: "Instagram content management", category: "Instagram", description: "Content calendar, publishing support and monthly performance report.", price: 6500, unit: "per month", tag: "Managed" },
  { id: "SVC-004", name: "TikTok creator campaign", category: "TikTok", description: "Creator outreach and sponsored content coordination with reporting.", price: 8000, unit: "per campaign", tag: "Creators" },
  { id: "SVC-005", name: "Facebook ads management", category: "Facebook", description: "Campaign setup, audience targeting, optimisation and transparent reporting.", price: 5000, unit: "per campaign", tag: "Advertising" },
  { id: "SVC-006", name: "Brand social media audit", category: "Multi-platform", description: "Profile review, competitor snapshot and actionable growth recommendations.", price: 3000, unit: "per audit", tag: "Strategy" }
];

const nav = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Services", icon: ShoppingBag },
  { label: "Campaigns", icon: Megaphone },
  { label: "Customers", icon: Users },
  { label: "Wallet", icon: Wallet },
  { label: "API & Resellers", icon: Command },
  { label: "Reports", icon: Activity }
];

const money = (n: number) => "KSh " + n.toLocaleString("en-KE");

export default function DashboardClient() {\n  const router = useRouter();
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All services");
  const [cart, setCart] = useState<Service[]>([]);
  const [notice, setNotice] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const filtered = useMemo(() => services.filter(s =>
    (category === "All services" || s.category === category) &&
    (s.name + " " + s.description + " " + s.category).toLowerCase().includes(query.toLowerCase())
  ), [category, query]);

  const addService = (service: Service) => {
    setCart(old => old.some(s => s.id === service.id) ? old : [...old, service]);
    setNotice(service.name + " added to your campaign shortlist.");
    window.setTimeout(() => setNotice(""), 3000);
  };

  const categories = ["All services", ...Array.from(new Set(services.map(s => s.category)))];

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-mark">B<span>.</span></div><div><strong>BLINDSIGHT</strong><small>MEDIA MARKETING</small></div><button className="mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={18}/></button></div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>{nav.map(item => <button key={item.label} className={active === item.label ? "nav-item active" : "nav-item"} onClick={() => { setActive(item.label); setMobileNav(false); }}><item.icon size={17}/><span>{item.label}</span>{item.label === "API & Resellers" && <span className="nav-new">NEW</span>}</button>)}</nav>
        <div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><Headphones size={17}/></div><strong>Need a hand?</strong><p>Our team is here to help you run better campaigns.</p><button onClick={() => setNotice("Support contact details will be configured in settings.")}>Contact support <ArrowUpRight size={13}/></button></div><button className="nav-item"><Settings size={17}/><span>Settings</span></button><button className="nav-item" onClick={async () => { const supabase = createClient(); await supabase.auth.signOut(); router.replace("/login"); router.refresh(); }}><LogOut size={17}/><span>Sign out</span></button><div className="profile"><div className="avatar">BM</div><div><strong>Blindsight Admin</strong><small>Workspace owner</small></div><ChevronDown size={15}/></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="top-left"><button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={20}/></button><div className="breadcrumb">Workspace <span>/</span> <b>{active}</b></div></div><div className="top-actions"><div className="status-pill"><span/> All systems operational</div><button className="icon-btn" aria-label="Help"><CircleHelp size={18}/></button><button className="icon-btn notification" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">BM</div></div></header>

        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow">WEDNESDAY, DECEMBER 10, 2026</div><h1>{active === "Overview" ? "Good morning, Admin" : active}</h1><p className="subheading">{active === "Overview" ? "Your marketing operations, all in one place." : "Manage your " + active.toLowerCase() + " workspace."}</p></div><button className="primary-btn" onClick={() => { setActive("Services"); document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }); }}><Plus size={16}/> New campaign</button></div>

          <div className="metric-grid">
            <div className="metric-card"><div className="metric-top"><span>Total campaigns</span><span className="metric-icon purple"><Megaphone size={17}/></span></div><div className="metric-value">—</div><div className="metric-foot"><span className="muted">Live data pending</span></div></div>
            <div className="metric-card"><div className="metric-top"><span>Active customers</span><span className="metric-icon blue"><Users size={17}/></span></div><div className="metric-value">—</div><div className="metric-foot"><span className="muted">Live data pending</span></div></div>
            <div className="metric-card"><div className="metric-top"><span>Campaign spend</span><span className="metric-icon gold"><Wallet size={17}/></span></div><div className="metric-value">KSh 0</div><div className="metric-foot"><span className="muted">No payments recorded</span></div></div>
            <div className="metric-card"><div className="metric-top"><span>Delivery rate</span><span className="metric-icon cyan"><Gauge size={17}/></span></div><div className="metric-value">—</div><div className="metric-foot"><span className="muted">No delivery data yet</span></div></div>
          </div>

          <div className="section-heading"><div><h2>Campaign performance</h2><p>Monitor campaign activity across your workspace.</p></div><button className="secondary-btn" onClick={() => setNotice("Reports will be available after analytics integration.")}><Download size={14}/> Export report</button></div>
          <div className="performance-card"><div className="performance-summary"><div><span className="chart-label">CAMPAIGN REACH</span><div className="chart-number">Awaiting campaigns</div><small>No live performance data yet</small></div><div className="chart-legend"><span><i className="legend-dot cyan-dot"/> Reach</span><span><i className="legend-dot violet-dot"/> Engagement</span></div></div><div className="chart"><div className="chart-y"><span>150k</span><span>100k</span><span>50k</span><span>0</span></div><div className="chart-plot"><div className="gridline g1"/><div className="gridline g2"/><div className="gridline g3"/><svg viewBox="0 0 760 190" preserveAspectRatio="none" role="img" aria-label="Illustrative campaign reach trend"><defs><linearGradient id="fillReach" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#20c6d7" stopOpacity=".23"/><stop offset="100%" stopColor="#20c6d7" stopOpacity="0"/></linearGradient></defs><path d="M0 151 C45 142 55 126 95 132 S155 105 190 116 S245 84 285 101 S340 79 380 88 S440 52 475 67 S535 48 570 59 S635 26 665 39 S720 18 760 22 L760 190 L0 190Z" fill="url(#fillReach)"/><path d="M0 151 C45 142 55 126 95 132 S155 105 190 116 S245 84 285 101 S340 79 380 88 S440 52 475 67 S535 48 570 59 S635 26 665 39 S720 18 760 22" fill="none" stroke="#20c6d7" strokeWidth="3" vectorEffect="non-scaling-stroke"/><path d="M0 169 C55 162 65 151 95 158 S150 142 190 151 S250 128 285 140 S345 126 380 133 S440 111 475 119 S535 106 570 114 S630 91 665 101 S720 87 760 91" fill="none" stroke="#8874ff" strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg><div className="chart-x"><span>Nov 12</span><span>Nov 16</span><span>Nov 20</span><span>Nov 24</span><span>Nov 28</span><span>Dec 02</span><span>Dec 06</span><span>Dec 10</span></div></div></div></div>

          <div className="lower-grid">
            <section className="panel" id="services"><div className="panel-heading"><div><h2>Marketing services</h2><p>Explore transparent, professionally managed services.</p></div><button className="text-btn" onClick={() => setShowAll(!showAll)}>{showAll ? "Show less" : "View all"} <ArrowUpRight size={14}/></button></div><div className="service-tools"><div className="search-box"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search services..."/></div><select value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">{categories.map(c => <option key={c}>{c}</option>)}</select></div><div className="service-list">{(showAll ? filtered : filtered.slice(0, 4)).map(service => <div className="service-row" key={service.id}><div className="service-symbol"><Zap size={17}/></div><div className="service-info"><strong>{service.name}</strong><p>{service.description}</p><span>{service.category} · {service.tag}</span></div><div className="service-buy"><strong>{money(service.price)}</strong><small>{service.unit}</small><button onClick={() => addService(service)}>{cart.some(s => s.id === service.id) ? <><Check size={13}/> Added</> : <><Plus size={13}/> Add</>}</button></div></div>)}{filtered.length === 0 && <div className="empty-state">No services match that search.</div>}</div></section>
            <aside className="right-column"><div className="panel wallet-panel"><div className="panel-heading"><div><h2>Wallet balance</h2><p>Available workspace funds</p></div><span className="wallet-icon"><CreditCard size={18}/></span></div><div className="wallet-amount">KSh 0.00</div><div className="wallet-caption">Connect payments to activate deposits.</div><button className="secondary-btn full-btn" onClick={() => setNotice("Payment integration is not connected yet.")}>Add funds <Plus size={14}/></button></div><div className="panel shortlist-panel"><div className="panel-heading"><div><h2>Campaign shortlist</h2><p>{cart.length} selected service{cart.length === 1 ? "" : "s"}</p></div><span className="shortlist-count">{cart.length}</span></div>{cart.length ? <><div className="shortlist-items">{cart.map(s => <div className="shortlist-item" key={s.id}><span>{s.name}</span><button onClick={() => setCart(old => old.filter(x => x.id !== s.id))} aria-label={"Remove " + s.name}><X size={13}/></button><b>{money(s.price)}</b></div>)}</div><div className="shortlist-total"><span>Estimated total</span><strong>{money(cart.reduce((sum, s) => sum + s.price, 0))}</strong></div><button className="primary-btn full-btn" onClick={() => setNotice("Campaign request flow will activate after account and checkout setup.")}>Continue to request <ArrowUpRight size={14}/></button></> : <div className="shortlist-empty"><ShoppingBag size={22}/><p>Your selected services will appear here.</p></div>}</div><div className="compliance-note"><ShieldCheck size={17}/><div><strong>Built for sustainable growth</strong><p>We support legitimate advertising, creator partnerships and audience development—not artificial followers, subscribers or engagement.</p></div></div></aside>
          </div>
          <footer><span>© 2026 Blindsight Media Marketing</span><span><ShieldCheck size={13}/> Secure workspace <span className="footer-dot">·</span> Built for transparency</span></footer>
        </div>
      </section>
      {notice && <div className="toast"><Check size={16}/>{notice}<button onClick={() => setNotice("")} aria-label="Dismiss"><X size={14}/></button></div>}
    </main>
  );
}