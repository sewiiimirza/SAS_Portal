import { useState } from "react";
import {
  LayoutDashboard, Youtube, Music2, Wrench, CreditCard, Users,
  BarChart3, LogOut, Plus, Pencil, Trash2, Search, Bell, Sun, Moon,
  Shield, UserCheck, User, Eye, Heart, Play, FileText, Image, Video,
  Download, Upload, Check, X, Menu, Zap, Target, Layers, Activity,
  DollarSign, Clock, TrendingUp, TrendingDown, ChevronDown, AlertCircle,
  CheckCircle, Lock, Settings, ArrowRight, RefreshCw, Star, Globe,
  MapPin, ToggleLeft, ToggleRight, Camera, Mail, Key, CreditCard as CardIcon
} from "lucide-react";
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

// ─── Theme ───────────────────────────────────────────────────────────────────
const THEMES = {
  dark: {
    bg: "#070711", bgSecondary: "#0e0e1a", bgTertiary: "#151524",
    bgCard: "#12121f", bgCardHover: "#191930", border: "#1e1e35",
    borderAccent: "#2a2a50", text: "#e8e8f0", textSecondary: "#8888aa",
    textMuted: "#555575", accent: "#6c63ff", accentSecondary: "#ff6584",
    accentTertiary: "#43e8d8", accentYellow: "#ffd166", accentGreen: "#06d6a0",
    gradient1: "linear-gradient(135deg, #6c63ff 0%, #43e8d8 100%)",
    gradient2: "linear-gradient(135deg, #ff6584 0%, #ffd166 100%)",
    gradient3: "linear-gradient(135deg, #06d6a0 0%, #43e8d8 100%)",
  },
  light: {
    bg: "#f0f0fa", bgSecondary: "#ffffff", bgTertiary: "#f8f8ff",
    bgCard: "#ffffff", bgCardHover: "#f4f4fc", border: "#e0e0f0",
    borderAccent: "#c8c8e8", text: "#1a1a2e", textSecondary: "#555575",
    textMuted: "#9090b0", accent: "#5a52e8", accentSecondary: "#e8506a",
    accentTertiary: "#1ecdc0", accentYellow: "#f0be00", accentGreen: "#04c090",
    gradient1: "linear-gradient(135deg, #5a52e8 0%, #1ecdc0 100%)",
    gradient2: "linear-gradient(135deg, #e8506a 0%, #f0be00 100%)",
    gradient3: "linear-gradient(135deg, #04c090 0%, #1ecdc0 100%)",
  }
};

// ─── Mock Data ────────────────────────────────────────────────────────────────
const weeklyData = [
  { day: "Mon", views: 12400, likes: 980, shares: 340 },
  { day: "Tue", views: 18200, likes: 1420, shares: 520 },
  { day: "Wed", views: 15600, likes: 1100, shares: 430 },
  { day: "Thu", views: 22800, likes: 1840, shares: 680 },
  { day: "Fri", views: 28400, likes: 2200, shares: 820 },
  { day: "Sat", views: 34200, likes: 2780, shares: 1020 },
  { day: "Sun", views: 29800, likes: 2340, shares: 880 },
];
const monthlyData = [
  { month: "Jan", yt: 142000, tt: 98000, revenue: 2800 },
  { month: "Feb", yt: 168000, tt: 124000, revenue: 3400 },
  { month: "Mar", yt: 195000, tt: 152000, revenue: 4100 },
  { month: "Apr", yt: 221000, tt: 188000, revenue: 4900 },
  { month: "May", yt: 248000, tt: 214000, revenue: 5600 },
  { month: "Jun", yt: 286000, tt: 252000, revenue: 6400 },
  { month: "Jul", yt: 312000, tt: 278000, revenue: 7100 },
  { month: "Aug", yt: 298000, tt: 265000, revenue: 6800 },
  { month: "Sep", yt: 334000, tt: 302000, revenue: 7600 },
  { month: "Oct", yt: 368000, tt: 338000, revenue: 8400 },
  { month: "Nov", yt: 412000, tt: 374000, revenue: 9200 },
  { month: "Dec", yt: 446000, tt: 408000, revenue: 10100 },
];
const platformData = [
  { name: "YouTube", value: 58, color: "#6c63ff" },
  { name: "TikTok", value: 32, color: "#ff6584" },
  { name: "Other", value: 10, color: "#43e8d8" },
];
const nichesData = [
  { id: 1, name: "Luxury Lifestyle", category: "Lifestyle", posts: 124, videos: 48, docs: 12, images: 340, status: "active", engagement: 8.4, platform: ["yt","tt"], thumbnail: "🏖️" },
  { id: 2, name: "AI & Tech News", category: "Technology", posts: 98, videos: 62, docs: 28, images: 215, status: "active", engagement: 12.1, platform: ["yt","tt"], thumbnail: "🤖" },
  { id: 3, name: "Crypto & Finance", category: "Finance", posts: 156, videos: 34, docs: 45, images: 280, status: "active", engagement: 9.7, platform: ["yt"], thumbnail: "💎" },
  { id: 4, name: "Fitness & Health", category: "Health", posts: 87, videos: 55, docs: 18, images: 420, status: "paused", engagement: 6.2, platform: ["tt"], thumbnail: "💪" },
  { id: 5, name: "Travel Vlogs", category: "Travel", posts: 203, videos: 88, docs: 8, images: 680, status: "active", engagement: 14.3, platform: ["yt","tt"], thumbnail: "✈️" },
  { id: 6, name: "Food & Recipes", category: "Food", posts: 142, videos: 71, docs: 22, images: 560, status: "active", engagement: 11.8, platform: ["tt"], thumbnail: "🍜" },
];
const toolsData = [
  { id: 1, name: "Auto Caption Generator", category: "AI Writing", status: "active", uses: 2840, icon: "✍️", desc: "Generate captions for any niche automatically" },
  { id: 2, name: "Thumbnail Creator", category: "Design", status: "active", uses: 1620, icon: "🎨", desc: "AI-powered thumbnail designs for YouTube" },
  { id: 3, name: "Hashtag Optimizer", category: "SEO", status: "active", uses: 3210, icon: "#️⃣", desc: "Find trending hashtags for TikTok & YouTube" },
  { id: 4, name: "Video Scheduler", category: "Automation", status: "active", uses: 1840, icon: "📅", desc: "Schedule posts across all platforms" },
  { id: 5, name: "Analytics Exporter", category: "Analytics", status: "inactive", uses: 920, icon: "📊", desc: "Export analytics to Excel/PDF" },
  { id: 6, name: "Content Repurposer", category: "AI Writing", status: "active", uses: 1340, icon: "🔄", desc: "Convert YouTube videos to TikTok format" },
];

// All system users (managed by SuperAdmin)
const allUsers = [
  { id: 1, name: "Ahmed Raza", email: "ahmed@gmail.com", role: "super_admin", plan: "Pro Global", joined: "Jan 2024", status: "active", avatar: "AR", permissions: ["all"] },
  { id: 2, name: "Fatima Khan", email: "fatima@gmail.com", role: "admin", plan: "Pro PK", joined: "Feb 2024", status: "active", avatar: "FK", permissions: ["niches","tools","analytics"] },
  { id: 3, name: "Hassan Ali", email: "hassan@gmail.com", role: "admin", plan: "Pro PK", joined: "Mar 2024", status: "active", avatar: "HA", permissions: ["tools","analytics"] },
  { id: 4, name: "Sara Malik", email: "sara@gmail.com", role: "user", plan: "1 Month – $1", joined: "Apr 2024", status: "active", avatar: "SM", permissions: ["tools"] },
  { id: 5, name: "Usman Shah", email: "usman@gmail.com", role: "user", plan: "3 Months – $3", joined: "May 2024", status: "active", avatar: "US", permissions: ["tools"] },
  { id: 6, name: "Zara Noor", email: "zara@gmail.com", role: "user", plan: "Yearly – $12", joined: "Mar 2024", status: "suspended", avatar: "ZN", permissions: ["tools"] },
];

// ─── Shared UI Components ────────────────────────────────────────────────────
const Badge = ({ children, color = "accent", t }) => {
  const colors = {
    accent:  { bg: `${t.accent}22`,          text: t.accent,          border: `${t.accent}44` },
    green:   { bg: `${t.accentGreen}22`,      text: t.accentGreen,     border: `${t.accentGreen}44` },
    red:     { bg: `${t.accentSecondary}22`,  text: t.accentSecondary, border: `${t.accentSecondary}44` },
    yellow:  { bg: `${t.accentYellow}22`,     text: t.accentYellow,    border: `${t.accentYellow}44` },
    cyan:    { bg: `${t.accentTertiary}22`,   text: t.accentTertiary,  border: `${t.accentTertiary}44` },
  };
  const c = colors[color] || colors.accent;
  return (
    <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700, letterSpacing: "0.5px", textTransform: "uppercase", whiteSpace: "nowrap" }}>
      {children}
    </span>
  );
};

const StatCard = ({ icon, label, value, change, positive, color, t }) => (
  <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "20px 24px", position: "relative", overflow: "hidden", transition: "all 0.3s", cursor: "default" }}>
    <div style={{ position: "absolute", right: -20, top: -20, width: 80, height: 80, borderRadius: "50%", background: `${color}15` }} />
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <div style={{ color: t.textSecondary, fontSize: 11, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.8px", marginBottom: 8 }}>{label}</div>
        <div style={{ color: t.text, fontSize: 26, fontWeight: 800, lineHeight: 1 }}>{value}</div>
        <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 4, color: positive ? t.accentGreen : t.accentSecondary, fontSize: 12, fontWeight: 600 }}>
          {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{change}
        </div>
      </div>
      <div style={{ background: `${color}20`, border: `1px solid ${color}33`, borderRadius: 12, padding: 11, color }}>{icon}</div>
    </div>
  </div>
);

// ─── Modal Components ────────────────────────────────────────────────────────
const Modal = ({ isOpen, onClose, title, children, t }) => {
  if (!isOpen) return null;
  return (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 }}>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 20, padding: "28px 32px", maxWidth: 600, width: "90%", maxHeight: "90vh", overflowY: "auto", position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ color: t.text, fontSize: 20, fontWeight: 800 }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer", padding: 4 }}><X size={20} /></button>
        </div>
        {children}
      </div>
    </div>
  );
};

// ─── LOGIN VIEW ───────────────────────────────────────────────────────────────
const LoginView = ({ t, onLogin }) => {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  // Quick login demo buttons
  const demoAccounts = [
    { label: "Super Admin", email: "ahmed@gmail.com", role: "super_admin", color: t.accent },
    { label: "Admin", email: "fatima@gmail.com", role: "admin", color: t.accentTertiary },
    { label: "User", email: "sara@gmail.com", role: "user", color: t.accentYellow },
  ];
  return (
    <div style={{ minHeight: "100vh", background: t.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'DM Sans', sans-serif", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${t.accent}15 0%, transparent 70%)`, top: -100, left: -100 }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${t.accentSecondary}10 0%, transparent 70%)`, bottom: -80, right: -80 }} />
      <div style={{ width: "100%", maxWidth: 440, padding: "0 20px", position: "relative", zIndex: 2 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: t.gradient1, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Zap size={20} color="#fff" fill="#fff" />
            </div>
            <span style={{ fontSize: 26, fontWeight: 900, color: t.text, letterSpacing: "-0.5px" }}>AutoViral<span style={{ color: t.accent }}>.</span></span>
          </div>
          <div style={{ color: t.textSecondary, fontSize: 13 }}>YouTube & TikTok Automation Portal</div>
        </div>
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 24, padding: "32px 36px", boxShadow: `0 24px 80px ${t.accent}10` }}>
          <h2 style={{ color: t.text, fontSize: 20, fontWeight: 800, marginBottom: 4 }}>Welcome back 👋</h2>
          <p style={{ color: t.textSecondary, fontSize: 13, marginBottom: 22 }}>Sign in to your workspace</p>
          {/* Google */}
          <button onClick={() => onLogin("super_admin")} style={{ width: "100%", padding: "12px 18px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 11, color: t.text, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 18 }}>
            <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
            Continue with Google
          </button>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
            <div style={{ flex: 1, height: 1, background: t.border }} />
            <span style={{ color: t.textMuted, fontSize: 11 }}>or email</span>
            <div style={{ flex: 1, height: 1, background: t.border }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email address"
              style={{ padding: "11px 14px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, fontSize: 13, outline: "none" }} />
            <input value={pass} onChange={e => setPass(e.target.value)} type="password" placeholder="Password"
              style={{ padding: "11px 14px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 10, color: t.text, fontSize: 13, outline: "none" }} />
          </div>
          <button onClick={() => onLogin("super_admin")} style={{ width: "100%", marginTop: 18, padding: "13px", background: t.gradient1, border: "none", borderRadius: 11, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            Sign In <ArrowRight size={15} />
          </button>
          {/* Demo quick access */}
          <div style={{ marginTop: 20, padding: "14px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 12 }}>
            <div style={{ color: t.textMuted, fontSize: 11, fontWeight: 600, textAlign: "center", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>Demo — Click to login as</div>
            <div style={{ display: "flex", gap: 8 }}>
              {demoAccounts.map(a => (
                <button key={a.role} onClick={() => onLogin(a.role)}
                  style={{ flex: 1, padding: "8px 6px", background: `${a.color}18`, border: `1px solid ${a.color}44`, borderRadius: 8, color: a.color, fontSize: 11, fontWeight: 700, cursor: "pointer" }}>
                  {a.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DASHBOARD (SuperAdmin / Admin) ──────────────────────────────────────────
const DashboardView = ({ t, role }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <div>
        <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px", marginBottom: 3 }}>Command Center 🚀</h1>
        <p style={{ color: t.textSecondary, fontSize: 13 }}>Saturday, May 2, 2026 · Your automation overview</p>
      </div>
      {role === "super_admin" && (
        <button style={{ padding: "10px 18px", background: t.gradient1, border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <Plus size={14} /> New Niche
        </button>
      )}
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
      <StatCard icon={<Eye size={18} />} label="Total Views" value="3.2M" change="+22.4% this month" positive t={t} color={t.accent} />
      <StatCard icon={<Heart size={18} />} label="Total Likes" value="284K" change="+18.7% this month" positive t={t} color={t.accentSecondary} />
      <StatCard icon={<Play size={18} />} label="Active Niches" value="24" change="+3 niches" positive t={t} color={t.accentTertiary} />
      <StatCard icon={<DollarSign size={18} />} label="Revenue" value="$8,420" change="-2.1% vs last month" positive={false} t={t} color={t.accentYellow} />
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 16 }}>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div>
            <div style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Weekly Engagement</div>
            <div style={{ color: t.textSecondary, fontSize: 12 }}>Views & likes across platforms</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["7D","30D","1Y"].map(p => (
              <button key={p} style={{ padding: "4px 10px", background: p === "7D" ? t.accent : t.bgTertiary, border: `1px solid ${p === "7D" ? t.accent : t.border}`, borderRadius: 7, color: p === "7D" ? "#fff" : t.textSecondary, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>{p}</button>
            ))}
          </div>
        </div>
        <ResponsiveContainer width="100%" height={190}>
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="gv" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={t.accent} stopOpacity={0.3}/><stop offset="95%" stopColor={t.accent} stopOpacity={0}/></linearGradient>
              <linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={t.accentSecondary} stopOpacity={0.3}/><stop offset="95%" stopColor={t.accentSecondary} stopOpacity={0}/></linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={t.border} />
            <XAxis dataKey="day" stroke={t.textMuted} fontSize={10} />
            <YAxis stroke={t.textMuted} fontSize={10} />
            <Tooltip 
              contentStyle={{ 
                background: t.bgCard, 
                border: `1px solid ${t.border}`, 
                borderRadius: 8, 
                color: t.text 
              }}
              labelStyle={{ color: t.text }}
              itemStyle={{ color: t.text }}
            />
            <Area type="monotone" dataKey="views" stroke={t.accent} strokeWidth={2} fill="url(#gv)" name="Views" />
            <Area type="monotone" dataKey="likes" stroke={t.accentSecondary} strokeWidth={2} fill="url(#gl)" name="Likes" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Platform Split</div>
        <div style={{ color: t.textSecondary, fontSize: 12, marginBottom: 14 }}>Traffic by platform</div>
        <ResponsiveContainer width="100%" height={140}>
          <PieChart>
            <Pie data={platformData} cx="50%" cy="50%" innerRadius={40} outerRadius={62} paddingAngle={4} dataKey="value">
              {platformData.map((e, i) => <Cell key={i} fill={e.color} />)}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                background: t.bgCard, 
                border: `1px solid ${t.border}`, 
                borderRadius: 8, 
                color: t.text 
              }}
              labelStyle={{ color: t.text }}
              itemStyle={{ color: t.text }}
            />
          </PieChart>
        </ResponsiveContainer>
        {platformData.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.color }} />
              <span style={{ color: t.textSecondary, fontSize: 12 }}>{p.name}</span>
            </div>
            <span style={{ color: t.text, fontSize: 12, fontWeight: 700 }}>{p.value}%</span>
          </div>
        ))}
      </div>
    </div>
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Monthly Revenue</div>
        <div style={{ color: t.textSecondary, fontSize: 12, marginBottom: 14 }}>Subscription earnings</div>
        <ResponsiveContainer width="100%" height={170}>
          <BarChart data={monthlyData.slice(6)}>
            <CartesianGrid strokeDasharray="3 3" stroke={t.border} />
            <XAxis dataKey="month" stroke={t.textMuted} fontSize={10} />
            <YAxis stroke={t.textMuted} fontSize={10} />
            <Tooltip 
              contentStyle={{ 
                background: t.bgCard, 
                border: `1px solid ${t.border}`, 
                borderRadius: 8, 
                color: t.text 
              }}
              labelStyle={{ color: t.text }}
              itemStyle={{ color: t.text }}
            />
            <Bar dataKey="revenue" fill={t.accentGreen} radius={[5,5,0,0]} name="Revenue $" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Recent Activity</div>
        {[
          { icon: "🎬", action: "New video uploaded", niche: "AI & Tech News", time: "2m ago", color: t.accent },
          { icon: "📸", action: "12 images added", niche: "Luxury Lifestyle", time: "14m ago", color: t.accentSecondary },
          { icon: "📄", action: "Doc published", niche: "Crypto & Finance", time: "1h ago", color: t.accentYellow },
          { icon: "👤", action: "New user subscribed", niche: "Plan: 1 Month $1", time: "2h ago", color: t.accentGreen },
          { icon: "🔥", action: "Viral post detected", niche: "Travel Vlogs", time: "3h ago", color: t.accentTertiary },
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: i < 4 ? `1px solid ${t.border}` : "none" }}>
            <div style={{ width: 32, height: 32, borderRadius: 9, background: `${item.color}18`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, flexShrink: 0 }}>{item.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ color: t.text, fontSize: 12, fontWeight: 600 }}>{item.action}</div>
              <div style={{ color: t.textMuted, fontSize: 11 }}>{item.niche}</div>
            </div>
            <div style={{ color: t.textMuted, fontSize: 11 }}>{item.time}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// ─── NICHE MANAGER (SuperAdmin / Admin with perm) ─────────────────────────────
const NichesView = ({ t, role }) => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showAddNiche, setShowAddNiche] = useState(false);
  const [niches, setNiches] = useState(nichesData);
  const [editingNiche, setEditingNiche] = useState(null);
  
  // Form state for adding/editing niche
  const [nicheForm, setNicheForm] = useState({
    name: "",
    category: "",
    thumbnail: "🏖️",
    platform: [],
    description: "",
    imageUrl: "",
    videoUrl: "",
    docUrl: ""
  });
  
  const resetNicheForm = () => {
    setNicheForm({
      name: "",
      category: "",
      thumbnail: "🏖️",
      platform: [],
      description: "",
      imageUrl: "",
      videoUrl: "",
      docUrl: ""
    });
    setEditingNiche(null);
  };
  
  const handleAddNiche = () => {
    if (!nicheForm.name || !nicheForm.category) {
      alert("Please fill in all required fields");
      return;
    }
    
    const newNiche = {
      id: editingNiche ? editingNiche.id : Date.now(),
      name: nicheForm.name,
      category: nicheForm.category,
      posts: editingNiche ? editingNiche.posts : 0,
      videos: editingNiche ? editingNiche.videos : 0,
      docs: editingNiche ? editingNiche.docs : 0,
      images: editingNiche ? editingNiche.images : 0,
      status: "active",
      engagement: Math.random() * 15 + 5,
      platform: nicheForm.platform,
      thumbnail: nicheForm.thumbnail,
      description: nicheForm.description,
      imageUrl: nicheForm.imageUrl,
      videoUrl: nicheForm.videoUrl,
      docUrl: nicheForm.docUrl
    };
    
    if (editingNiche) {
      setNiches(niches.map(n => n.id === editingNiche.id ? newNiche : n));
    } else {
      setNiches([...niches, newNiche]);
    }
    
    setShowAddNiche(false);
    resetNicheForm();
  };
  
  const handleEditNiche = (niche) => {
    setEditingNiche(niche);
    setNicheForm({
      name: niche.name,
      category: niche.category,
      thumbnail: niche.thumbnail,
      platform: niche.platform,
      description: niche.description || "",
      imageUrl: niche.imageUrl || "",
      videoUrl: niche.videoUrl || "",
      docUrl: niche.docUrl || ""
    });
    setShowAddNiche(true);
  };
  
  const handleDeleteNiche = (id) => {
    if (confirm("Are you sure you want to delete this niche?")) {
      setNiches(niches.filter(n => n.id !== id));
    }
  };
  
  const togglePlatform = (platform) => {
    setNicheForm(prev => ({
      ...prev,
      platform: prev.platform.includes(platform) 
        ? prev.platform.filter(p => p !== platform)
        : [...prev.platform, platform]
    }));
  };
  
  const filtered = niches.filter(n =>
    n.name.toLowerCase().includes(search.toLowerCase()) && (filter === "all" || n.status === filter)
  );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>Niche Manager</h1>
          <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>{niches.length} niches · images, videos, docs</p>
        </div>
        {role === "super_admin" && (
          <button onClick={() => setShowAddNiche(true)} style={{ padding: "10px 18px", background: t.gradient1, border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <Plus size={14} /> Create Niche
          </button>
        )}
      </div>
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <div style={{ position: "relative", flex: 1, maxWidth: 300 }}>
          <Search size={13} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: t.textMuted }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search niches..."
            style={{ width: "100%", padding: "9px 12px 9px 34px", background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
        </div>
        {["all","active","paused"].map(f => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ padding: "8px 14px", background: filter === f ? t.accent : t.bgCard, border: `1px solid ${filter === f ? t.accent : t.border}`, borderRadius: 9, color: filter === f ? "#fff" : t.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>
            {f}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {filtered.map(n => (
          <div key={n.id} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: "hidden", transition: "all 0.25s", cursor: "pointer" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${t.accent}55`; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{ height: 72, background: t.gradient1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ fontSize: 32 }}>{n.thumbnail}</span>
              <div style={{ position: "absolute", top: 8, right: 8 }}>
                <Badge color={n.status === "active" ? "green" : "yellow"} t={t}>{n.status}</Badge>
              </div>
              <div style={{ position: "absolute", top: 8, left: 8, display: "flex", gap: 4 }}>
                {n.platform.includes("yt") && <div style={{ background: "#ff0000cc", padding: "2px 6px", borderRadius: 5, fontSize: 9, color: "#fff", fontWeight: 700 }}>YT</div>}
                {n.platform.includes("tt") && <div style={{ background: "#000000cc", padding: "2px 6px", borderRadius: 5, fontSize: 9, color: "#fff", fontWeight: 700 }}>TT</div>}
              </div>
            </div>
            <div style={{ padding: "14px" }}>
              <div style={{ color: t.text, fontSize: 14, fontWeight: 800, marginBottom: 1 }}>{n.name}</div>
              <div style={{ color: t.textMuted, fontSize: 11, marginBottom: 10 }}>{n.category}</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, marginBottom: 12 }}>
                {[{ l: "Posts", v: n.posts }, { l: "Videos", v: n.videos }, { l: "Images", v: n.images }, { l: "Docs", v: n.docs }].map((s, i) => (
                  <div key={i} style={{ background: t.bgTertiary, borderRadius: 7, padding: "6px 4px", textAlign: "center" }}>
                    <div style={{ color: t.textMuted, fontSize: 9, textTransform: "uppercase", letterSpacing: "0.4px" }}>{s.l}</div>
                    <div style={{ color: t.text, fontSize: 13, fontWeight: 800 }}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <span style={{ color: t.textSecondary, fontSize: 12 }}>Engagement</span>
                <span style={{ color: t.accentGreen, fontSize: 13, fontWeight: 800 }}>{n.engagement}%</span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <button style={{ flex: 1, padding: "7px", background: `${t.accent}18`, border: `1px solid ${t.accent}33`, borderRadius: 7, color: t.accent, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}>
                  <Upload size={11} /> Upload
                </button>
                {(role === "super_admin" || role === "admin") && (
                  <button onClick={() => handleEditNiche(n)} style={{ padding: "7px 10px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 7, color: t.textSecondary, cursor: "pointer", display: "flex" }}><Pencil size={12} /></button>
                )}
                {role === "super_admin" && (
                  <button onClick={() => handleDeleteNiche(n.id)} style={{ padding: "7px 10px", background: `${t.accentSecondary}15`, border: `1px solid ${t.accentSecondary}33`, borderRadius: 7, color: t.accentSecondary, cursor: "pointer", display: "flex" }}><Trash2 size={12} /></button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Add/Edit Niche Modal */}
      <Modal isOpen={showAddNiche} onClose={() => { setShowAddNiche(false); resetNicheForm(); }} title={editingNiche ? "Edit Niche" : "Create New Niche"} t={t}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Niche Name *</label>
              <input value={nicheForm.name} onChange={e => setNicheForm(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g., Luxury Lifestyle"
                style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Category *</label>
              <input value={nicheForm.category} onChange={e => setNicheForm(prev => ({ ...prev, category: e.target.value }))} placeholder="e.g., Lifestyle"
                style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            </div>
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Description</label>
            <textarea value={nicheForm.description} onChange={e => setNicheForm(prev => ({ ...prev, description: e.target.value }))} placeholder="Describe your niche..."
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box", minHeight: "80px", resize: "vertical" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Thumbnail Emoji</label>
            <input value={nicheForm.thumbnail} onChange={e => setNicheForm(prev => ({ ...prev, thumbnail: e.target.value }))} placeholder="🏖️"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 8, display: "block" }}>Platforms</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["yt", "tt"].map(platform => (
                <button key={platform} onClick={() => togglePlatform(platform)}
                  style={{ padding: "8px 16px", background: nicheForm.platform.includes(platform) ? `${t.accent}18` : t.bgTertiary, border: `1px solid ${nicheForm.platform.includes(platform) ? t.accent : t.border}`, borderRadius: 8, color: nicheForm.platform.includes(platform) ? t.accent : t.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                  {platform === "yt" ? "YouTube" : "TikTok"}
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Image URL</label>
            <input value={nicheForm.imageUrl} onChange={e => setNicheForm(prev => ({ ...prev, imageUrl: e.target.value }))} placeholder="https://example.com/image.jpg"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Video URL</label>
            <input value={nicheForm.videoUrl} onChange={e => setNicheForm(prev => ({ ...prev, videoUrl: e.target.value }))} placeholder="https://example.com/video.mp4"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Document URL</label>
            <input value={nicheForm.docUrl} onChange={e => setNicheForm(prev => ({ ...prev, docUrl: e.target.value }))} placeholder="https://example.com/document.pdf"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
            <button onClick={() => { setShowAddNiche(false); resetNicheForm(); }} style={{ padding: "10px 20px", background: "transparent", border: `1px solid ${t.border}`, borderRadius: 8, color: t.textSecondary, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Cancel
            </button>
            <button onClick={handleAddNiche} style={{ padding: "10px 20px", background: t.gradient1, border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
              {editingNiche ? "Update Niche" : "Create Niche"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ─── ANALYTICS ────────────────────────────────────────────────────────────────
const AnalyticsView = ({ t }) => {
  const [period, setPeriod] = useState("monthly");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>Analytics</h1>
          <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>Track performance across all platforms</p>
        </div>
        <div style={{ display: "flex", gap: 7 }}>
          {["weekly","monthly","yearly"].map(p => (
            <button key={p} onClick={() => setPeriod(p)} style={{ padding: "8px 14px", background: period === p ? t.accent : t.bgCard, border: `1px solid ${period === p ? t.accent : t.border}`, borderRadius: 9, color: period === p ? "#fff" : t.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>{p}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          { label: "Total Impressions", val: "12.4M", change: "+34%", color: t.accent },
          { label: "Watch Time (hrs)", val: "284K", change: "+28%", color: t.accentTertiary },
          { label: "New Subscribers", val: "18.2K", change: "+41%", color: t.accentGreen },
          { label: "Avg CTR Rate", val: "6.8%", change: "+1.2%", color: t.accentYellow },
        ].map((k, i) => (
          <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: "16px 18px" }}>
            <div style={{ color: t.text, fontSize: 22, fontWeight: 900 }}>{k.val}</div>
            <div style={{ color: t.textMuted, fontSize: 11, marginTop: 2 }}>{k.label}</div>
            <div style={{ color: t.accentGreen, fontSize: 12, fontWeight: 700, marginTop: 6 }}>{k.change}</div>
          </div>
        ))}
      </div>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 2 }}>Platform Performance — {period}</div>
        <div style={{ color: t.textSecondary, fontSize: 12, marginBottom: 18 }}>YouTube vs TikTok comparison</div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke={t.border} />
            <XAxis dataKey="month" stroke={t.textMuted} fontSize={10} />
            <YAxis stroke={t.textMuted} fontSize={10} />
            <Tooltip 
              contentStyle={{ 
                background: t.bgCard, 
                border: `1px solid ${t.border}`, 
                borderRadius: 8, 
                color: t.text 
              }}
              labelStyle={{ color: t.text }}
              itemStyle={{ color: t.text }}
            />
            <Legend />
            <Line type="monotone" dataKey="yt" stroke={t.accent} strokeWidth={2.5} dot={false} name="YouTube" />
            <Line type="monotone" dataKey="tt" stroke={t.accentSecondary} strokeWidth={2.5} dot={false} name="TikTok" />
            <Line type="monotone" dataKey="revenue" stroke={t.accentGreen} strokeWidth={2} dot={false} name="Revenue $" strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
          <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Top Niches by Engagement</div>
          {nichesData.sort((a,b) => b.engagement - a.engagement).slice(0,4).map((n) => (
            <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 26, height: 26, borderRadius: 7, background: t.bgTertiary, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>{n.thumbnail}</div>
              <div style={{ flex: 1 }}>
                <div style={{ color: t.text, fontSize: 12, fontWeight: 600 }}>{n.name}</div>
                <div style={{ height: 4, background: t.border, borderRadius: 2, marginTop: 4, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(n.engagement / 15) * 100}%`, background: t.gradient1, borderRadius: 2 }} />
                </div>
              </div>
              <span style={{ color: t.accentGreen, fontSize: 12, fontWeight: 800 }}>{n.engagement}%</span>
            </div>
          ))}
        </div>
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "22px" }}>
          <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Content Breakdown</div>
          {[{ label: "Videos", val: 68, color: t.accent }, { label: "Images", val: 45, color: t.accentSecondary }, { label: "Documents", val: 23, color: t.accentTertiary }].map((c, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                <span style={{ color: t.textSecondary, fontSize: 13 }}>{c.label}</span>
                <span style={{ color: t.text, fontSize: 13, fontWeight: 700 }}>{c.val}%</span>
              </div>
              <div style={{ height: 6, background: t.border, borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${c.val}%`, background: c.color, borderRadius: 3 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── TOOLS (All roles see this) ────────────────────────────────────────────────
const ToolsView = ({ t, role }) => {
  const [search, setSearch] = useState("");
  const [showAddTool, setShowAddTool] = useState(false);
  const [tools, setTools] = useState(toolsData);
  const [editingTool, setEditingTool] = useState(null);
  const canManage = role === "super_admin" || role === "admin";
  
  // Form state for adding/editing tool
  const [toolForm, setToolForm] = useState({
    name: "",
    category: "",
    icon: "🔧",
    description: "",
    publishUrl: "",
    imageUrl: "",
    status: "active"
  });
  
  const resetToolForm = () => {
    setToolForm({
      name: "",
      category: "",
      icon: "🔧",
      description: "",
      publishUrl: "",
      imageUrl: "",
      status: "active"
    });
    setEditingTool(null);
  };
  
  const handleAddTool = () => {
    if (!toolForm.name || !toolForm.category || !toolForm.publishUrl) {
      alert("Please fill in all required fields");
      return;
    }
    
    const newTool = {
      id: editingTool ? editingTool.id : Date.now(),
      name: toolForm.name,
      category: toolForm.category,
      status: toolForm.status,
      uses: editingTool ? editingTool.uses : 0,
      icon: toolForm.icon,
      desc: toolForm.description,
      publishUrl: toolForm.publishUrl,
      imageUrl: toolForm.imageUrl
    };
    
    if (editingTool) {
      setTools(tools.map(t => t.id === editingTool.id ? newTool : t));
    } else {
      setTools([...tools, newTool]);
    }
    
    setShowAddTool(false);
    resetToolForm();
  };
  
  const handleEditTool = (tool) => {
    setEditingTool(tool);
    setToolForm({
      name: tool.name,
      category: tool.category,
      icon: tool.icon,
      description: tool.desc || "",
      publishUrl: tool.publishUrl || "",
      imageUrl: tool.imageUrl || "",
      status: tool.status
    });
    setShowAddTool(true);
  };
  
  const handleDeleteTool = (id) => {
    if (confirm("Are you sure you want to delete this tool?")) {
      setTools(tools.filter(t => t.id !== id));
    }
  };
  
  const handleLaunchTool = (tool) => {
    if (tool.publishUrl) {
      window.open(tool.publishUrl, '_blank');
    } else {
      alert("No publish URL configured for this tool");
    }
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>Tools Hub</h1>
          <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>
            {role === "user" ? "Your subscribed automation tools" : "Manage your automation toolkit"}
          </p>
        </div>
        {canManage && (
          <button onClick={() => setShowAddTool(true)} style={{ padding: "10px 18px", background: t.gradient1, border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <Plus size={14} /> Add Tool
          </button>
        )}
      </div>
      {role === "user" && (
        <div style={{ background: `${t.accentGreen}15`, border: `1px solid ${t.accentGreen}44`, borderRadius: 12, padding: "12px 16px", display: "flex", alignItems: "center", gap: 10 }}>
          <CheckCircle size={16} style={{ color: t.accentGreen, flexShrink: 0 }} />
          <span style={{ color: t.accentGreen, fontSize: 13, fontWeight: 600 }}>Your subscription is active — You have access to all tools below.</span>
        </div>
      )}
      <div style={{ position: "relative", maxWidth: 320 }}>
        <Search size={13} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: t.textMuted }} />
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tools..."
          style={{ width: "100%", padding: "9px 12px 9px 33px", background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {tools.filter(tool => tool.name.toLowerCase().includes(search.toLowerCase())).map(tool => (
          <div key={tool.id} style={{ background: t.bgCard, border: `1px solid ${tool.status === "active" ? t.border : t.border}`, borderRadius: 15, padding: "20px", transition: "all 0.25s", opacity: tool.status === "inactive" ? 0.7 : 1 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = `${t.accent}55`; e.currentTarget.style.transform = "translateY(-2px)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = t.border; e.currentTarget.style.transform = "translateY(0)"; }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: 12, background: t.bgTertiary, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{tool.icon}</div>
              {canManage && (
                <div style={{ display: "flex", gap: 5 }}>
                  <button onClick={() => handleEditTool(tool)} style={{ padding: "5px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 7, color: t.textMuted, cursor: "pointer", display: "flex" }}><Pencil size={12} /></button>
                  <button onClick={() => handleDeleteTool(tool.id)} style={{ padding: "5px", background: `${t.accentSecondary}15`, border: `1px solid ${t.accentSecondary}33`, borderRadius: 7, color: t.accentSecondary, cursor: "pointer", display: "flex" }}><Trash2 size={12} /></button>
                </div>
              )}
            </div>
            <div style={{ color: t.text, fontSize: 14, fontWeight: 800, marginBottom: 4 }}>{tool.name}</div>
            <div style={{ color: t.textMuted, fontSize: 12, marginBottom: 12, lineHeight: 1.5 }}>{tool.desc}</div>
            {tool.imageUrl && (
              <div style={{ marginBottom: 12 }}>
                <img src={tool.imageUrl} alt={tool.name} style={{ width: "100%", height: 80, objectFit: "cover", borderRadius: 8 }} />
              </div>
            )}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <Badge color="accent" t={t}>{tool.category}</Badge>
              <span style={{ color: t.textSecondary, fontSize: 11 }}>{tool.uses.toLocaleString()} uses</span>
            </div>
            <button onClick={() => handleLaunchTool(tool)} disabled={tool.status === "inactive"}
              style={{ width: "100%", padding: "8px", background: tool.status === "active" ? `${t.accent}18` : t.bgTertiary, border: `1px solid ${tool.status === "active" ? `${t.accent}44` : t.border}`, borderRadius: 8, color: tool.status === "active" ? t.accent : t.textMuted, fontSize: 12, fontWeight: 700, cursor: tool.status === "active" ? "pointer" : "not-allowed" }}>
              {tool.status === "active" ? "Launch Tool →" : "Unavailable"}
            </button>
          </div>
        ))}
      </div>
      
      {/* Add/Edit Tool Modal */}
      <Modal isOpen={showAddTool} onClose={() => { setShowAddTool(false); resetToolForm(); }} title={editingTool ? "Edit Tool" : "Add New Tool"} t={t}>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Tool Name *</label>
              <input value={toolForm.name} onChange={e => setToolForm(prev => ({ ...prev, name: e.target.value }))} placeholder="e.g., Auto Caption Generator"
                style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            </div>
            <div>
              <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Category *</label>
              <input value={toolForm.category} onChange={e => setToolForm(prev => ({ ...prev, category: e.target.value }))} placeholder="e.g., AI Writing"
                style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            </div>
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Description</label>
            <textarea value={toolForm.description} onChange={e => setToolForm(prev => ({ ...prev, description: e.target.value }))} placeholder="Describe what this tool does..."
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box", minHeight: "80px", resize: "vertical" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Icon Emoji</label>
            <input value={toolForm.icon} onChange={e => setToolForm(prev => ({ ...prev, icon: e.target.value }))} placeholder="🔧"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Publish URL *</label>
            <input value={toolForm.publishUrl} onChange={e => setToolForm(prev => ({ ...prev, publishUrl: e.target.value }))} placeholder="https://example.com/tool"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Tool Image URL</label>
            <input value={toolForm.imageUrl} onChange={e => setToolForm(prev => ({ ...prev, imageUrl: e.target.value }))} placeholder="https://example.com/tool-image.jpg"
              style={{ width: "100%", padding: "10px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 8, display: "block" }}>Status</label>
            <div style={{ display: "flex", gap: 8 }}>
              {["active", "inactive"].map(status => (
                <button key={status} onClick={() => setToolForm(prev => ({ ...prev, status }))}
                  style={{ padding: "8px 16px", background: toolForm.status === status ? `${t.accent}18` : t.bgTertiary, border: `1px solid ${toolForm.status === status ? t.accent : t.border}`, borderRadius: 8, color: toolForm.status === status ? t.accent : t.textSecondary, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                  {status === "active" ? "Active" : "Inactive"}
                </button>
              ))}
            </div>
          </div>
          
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
            <button onClick={() => { setShowAddTool(false); resetToolForm(); }} style={{ padding: "10px 20px", background: "transparent", border: `1px solid ${t.border}`, borderRadius: 8, color: t.textSecondary, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
              Cancel
            </button>
            <button onClick={handleAddTool} style={{ padding: "10px 20px", background: t.gradient1, border: "none", borderRadius: 8, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>
              {editingTool ? "Update Tool" : "Add Tool"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

// ─── BILLING (SuperAdmin full, User sees own subscription) ────────────────────
const BillingView = ({ t, role, currentUser }) => {
  const plans = [
    { name: "1 Month", price: "$1", period: "/mo", features: ["Full Tools Access", "Download Assets", "Basic Support"], color: t.accent, pk: false },
    { name: "3 Months", price: "$3", period: "/3mo", features: ["Full Tools Access", "Download Assets", "Priority Support", "Save 0%"], color: t.accentTertiary, pk: false },
    { name: "Yearly", price: "$12", period: "/yr", features: ["Full Tools Access", "Download Assets", "Priority Support", "Save 66% vs monthly"], color: t.accentSecondary, pk: false, best: true },
  ];
  const payMethods = [
    { name: "Stripe (Card)", icon: "💳", desc: "Visa, Mastercard, Amex", tag: "Global" },
    { name: "JazzCash", icon: "📱", desc: "Pakistan mobile wallet", tag: "🇵🇰 PK" },
    { name: "EasyPaisa", icon: "💚", desc: "Pakistan digital payments", tag: "🇵🇰 PK" },
    { name: "Bank Transfer", icon: "🏦", desc: "Direct bank transfer", tag: "Global" },
  ];
  if (role === "user") {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div>
          <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>My Subscription</h1>
          <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>Manage your AutoViral plan</p>
        </div>
        {/* Current plan */}
        <div style={{ background: t.gradient1, borderRadius: 16, padding: "22px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, fontWeight: 600, marginBottom: 4 }}>CURRENT PLAN</div>
            <div style={{ color: "#fff", fontSize: 20, fontWeight: 900 }}>{currentUser.plan}</div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 4 }}>Next billing: June 2, 2026</div>
          </div>
          <Badge color="green" t={{ ...t, accentGreen: "#06d6a0", border: "#06d6a044" }}>Active</Badge>
        </div>
        {/* Plans */}
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Upgrade or Change Plan</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
          {plans.map((plan, i) => (
            <div key={i} style={{ background: t.bgCard, border: `2px solid ${plan.best ? plan.color : t.border}`, borderRadius: 14, padding: "20px", position: "relative" }}>
              {plan.best && <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: plan.color, color: "#fff", padding: "2px 12px", borderRadius: 20, fontSize: 10, fontWeight: 700 }}>BEST VALUE</div>}
              <div style={{ color: plan.color, fontSize: 26, fontWeight: 900 }}>{plan.price}<span style={{ color: t.textMuted, fontSize: 12, fontWeight: 400 }}>{plan.period}</span></div>
              <div style={{ color: t.text, fontSize: 15, fontWeight: 800, marginBottom: 12 }}>{plan.name}</div>
              {plan.features.map((f, j) => (
                <div key={j} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                  <Check size={12} style={{ color: plan.color }} /><span style={{ color: t.textSecondary, fontSize: 12 }}>{f}</span>
                </div>
              ))}
              <button style={{ width: "100%", marginTop: 14, padding: "9px", background: plan.best ? plan.color : "transparent", border: `1px solid ${plan.color}`, borderRadius: 9, color: plan.best ? "#fff" : plan.color, fontSize: 12, fontWeight: 700, cursor: "pointer" }}>
                {plan.name === "3 Months" ? "Current Plan" : "Switch Plan"}
              </button>
            </div>
          ))}
        </div>
        {/* Payment Methods */}
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Payment Methods</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
          {payMethods.map((m, i) => (
            <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 24 }}>{m.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ color: t.text, fontSize: 13, fontWeight: 700 }}>{m.name}</div>
                <div style={{ color: t.textMuted, fontSize: 11 }}>{m.desc}</div>
              </div>
              <Badge color={m.tag.includes("🇵🇰") ? "yellow" : "cyan"} t={t}>{m.tag}</Badge>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // Super Admin full billing management
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <div>
        <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>Billing Management</h1>
        <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>All subscription plans · Payment methods · Revenue</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        {[
          { label: "Active Subs", val: "847", color: t.accentGreen },
          { label: "Monthly Revenue", val: "$847", color: t.accent },
          { label: "PK Users", val: "312", color: t.accentYellow },
          { label: "Global Users", val: "535", color: t.accentTertiary },
        ].map((k, i) => (
          <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 13, padding: "16px 18px" }}>
            <div style={{ color: k.color, fontSize: 24, fontWeight: 900 }}>{k.val}</div>
            <div style={{ color: t.textMuted, fontSize: 12, marginTop: 2 }}>{k.label}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
        {plans.map((plan, i) => (
          <div key={i} style={{ background: t.bgCard, border: `2px solid ${plan.best ? plan.color : t.border}`, borderRadius: 14, padding: "20px", position: "relative" }}>
            {plan.best && <div style={{ position: "absolute", top: -11, left: "50%", transform: "translateX(-50%)", background: plan.color, color: "#fff", padding: "2px 12px", borderRadius: 20, fontSize: 10, fontWeight: 700 }}>BEST VALUE</div>}
            <div style={{ color: plan.color, fontSize: 24, fontWeight: 900 }}>{plan.price}<span style={{ color: t.textMuted, fontSize: 12 }}>{plan.period}</span></div>
            <div style={{ color: t.text, fontSize: 14, fontWeight: 800, margin: "8px 0 10px" }}>{plan.name} Plan</div>
            {plan.features.map((f, j) => (
              <div key={j} style={{ display: "flex", gap: 7, marginBottom: 5 }}>
                <Check size={11} style={{ color: plan.color, flexShrink: 0, marginTop: 2 }} /><span style={{ color: t.textSecondary, fontSize: 11 }}>{f}</span>
              </div>
            ))}
            <div style={{ display: "flex", gap: 7, marginTop: 14 }}>
              <button style={{ flex: 1, padding: "8px", background: `${plan.color}18`, border: `1px solid ${plan.color}44`, borderRadius: 8, color: plan.color, fontSize: 12, fontWeight: 700, cursor: "pointer" }}><Pencil size={12} /></button>
              <button style={{ padding: "8px 12px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 8, color: t.textSecondary, fontSize: 12, cursor: "pointer" }}><Settings size={12} /></button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 14, padding: "20px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Payment Gateway Status</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
          {payMethods.map((m, i) => (
            <div key={i} style={{ background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{m.icon}</span>
              <div>
                <div style={{ color: t.text, fontSize: 12, fontWeight: 700 }}>{m.name}</div>
                <div style={{ color: t.accentGreen, fontSize: 10, fontWeight: 600 }}>● Active</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ─── USER MANAGEMENT (SuperAdmin only) ────────────────────────────────────────
const UsersView = ({ t }) => {
  const [users, setUsers] = useState(allUsers);
  const [showCreateAdmin, setShowCreateAdmin] = useState(false);
  const [editPerms, setEditPerms] = useState(null);
  const allPerms = ["dashboard","niches","analytics","tools","billing","users"];
  const deleteUser = (id) => setUsers(u => u.filter(x => x.id !== id));
  const togglePerm = (userId, perm) => {
    setUsers(u => u.map(x => {
      if (x.id !== userId) return x;
      const perms = x.permissions.includes(perm) ? x.permissions.filter(p => p !== perm) : [...x.permissions, perm];
      return { ...x, permissions: perms };
    }));
  };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>User Management</h1>
          <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>Super Admin · Create, manage & control all roles</p>
        </div>
        <button onClick={() => setShowCreateAdmin(true)} style={{ padding: "10px 18px", background: t.gradient1, border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <Plus size={14} /> Create Admin
        </button>
      </div>
      {/* Role Summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
        {[
          { role: "Super Admin", count: users.filter(u => u.role === "super_admin").length, desc: "Full system access", icon: <Shield size={16} />, color: t.accent },
          { role: "Admin", count: users.filter(u => u.role === "admin").length, desc: "Can manage content & partial access", icon: <UserCheck size={16} />, color: t.accentTertiary },
          { role: "User", count: users.filter(u => u.role === "user").length, desc: "Tools access only (subscribed)", icon: <User size={16} />, color: t.accentYellow },
        ].map((r, i) => (
          <div key={i} style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 13, padding: "16px 18px", display: "flex", alignItems: "center", gap: 13 }}>
            <div style={{ width: 40, height: 40, borderRadius: 11, background: `${r.color}18`, border: `1px solid ${r.color}33`, display: "flex", alignItems: "center", justifyContent: "center", color: r.color }}>{r.icon}</div>
            <div>
              <div style={{ color: t.text, fontSize: 14, fontWeight: 800 }}>{r.count} {r.role}</div>
              <div style={{ color: t.textMuted, fontSize: 11 }}>{r.desc}</div>
            </div>
          </div>
        ))}
      </div>
      {/* Create Admin Modal */}
      {showCreateAdmin && (
        <div style={{ background: t.bgCard, border: `1px solid ${t.accent}55`, borderRadius: 16, padding: "22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <div style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Create New Admin</div>
            <button onClick={() => setShowCreateAdmin(false)} style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer" }}><X size={16} /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            {[{ ph: "Full Name", ic: <User size={13} /> }, { ph: "Email Address", ic: <Mail size={13} /> }].map((f, i) => (
              <div key={i} style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: t.textMuted }}>{f.ic}</span>
                <input placeholder={f.ph} style={{ width: "100%", padding: "10px 12px 10px 34px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
              </div>
            ))}
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 10 }}>Assign Page Permissions</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {allPerms.map(perm => (
                <button key={perm} style={{ padding: "6px 14px", background: `${t.accent}18`, border: `1px solid ${t.accent}44`, borderRadius: 8, color: t.accent, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize" }}>
                  <Check size={11} style={{ marginRight: 4 }} />{perm}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => setShowCreateAdmin(false)} style={{ flex: 1, padding: "10px", background: t.gradient1, border: "none", borderRadius: 9, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Create Admin</button>
            <button onClick={() => setShowCreateAdmin(false)} style={{ padding: "10px 18px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 9, color: t.textSecondary, fontSize: 13, cursor: "pointer" }}>Cancel</button>
          </div>
        </div>
      )}
      {/* Permissions Editor */}
      {editPerms && (
        <div style={{ background: t.bgCard, border: `1px solid ${t.accentTertiary}55`, borderRadius: 16, padding: "22px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ color: t.text, fontSize: 15, fontWeight: 700 }}>Edit Permissions — {users.find(u => u.id === editPerms)?.name}</div>
            <button onClick={() => setEditPerms(null)} style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer" }}><X size={16} /></button>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {allPerms.map(perm => {
              const user = users.find(u => u.id === editPerms);
              const hasPerm = user?.permissions?.includes(perm) || user?.permissions?.includes("all");
              return (
                <button key={perm} onClick={() => togglePerm(editPerms, perm)}
                  style={{ padding: "7px 14px", background: hasPerm ? `${t.accent}22` : t.bgTertiary, border: `1px solid ${hasPerm ? t.accent : t.border}`, borderRadius: 8, color: hasPerm ? t.accent : t.textMuted, fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize", display: "flex", alignItems: "center", gap: 6 }}>
                  {hasPerm ? <Check size={11} /> : <X size={11} />} {perm}
                </button>
              );
            })}
          </div>
          <button onClick={() => setEditPerms(null)} style={{ marginTop: 14, padding: "9px 20px", background: t.gradient1, border: "none", borderRadius: 9, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Save Permissions</button>
        </div>
      )}
      {/* Users Table */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead style={{ background: t.bgTertiary }}>
            <tr>
              {["User","Email","Role","Plan","Status","Permissions","Actions"].map((h, i) => (
                <th key={i} style={{ color: t.textMuted, fontSize: 10, fontWeight: 600, textAlign: "left", padding: "12px 14px", textTransform: "uppercase", letterSpacing: "0.5px" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={{ borderTop: `1px solid ${t.border}`, transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = t.bgCardHover}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: t.gradient1, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 800, flexShrink: 0 }}>{u.avatar}</div>
                    <span style={{ color: t.text, fontSize: 12, fontWeight: 600 }}>{u.name}</span>
                  </div>
                </td>
                <td style={{ padding: "12px 14px", color: t.textSecondary, fontSize: 12 }}>{u.email}</td>
                <td style={{ padding: "12px 14px" }}>
                  <Badge color={u.role === "super_admin" ? "accent" : u.role === "admin" ? "cyan" : "yellow"} t={t}>
                    {u.role.replace("_"," ")}
                  </Badge>
                </td>
                <td style={{ padding: "12px 14px", color: t.textSecondary, fontSize: 12 }}>{u.plan}</td>
                <td style={{ padding: "12px 14px" }}><Badge color={u.status === "active" ? "green" : "red"} t={t}>{u.status}</Badge></td>
                <td style={{ padding: "12px 14px" }}>
                  {u.role === "user" ? (
                    <span style={{ color: t.textMuted, fontSize: 11 }}>Tools only</span>
                  ) : u.role === "super_admin" ? (
                    <span style={{ color: t.accent, fontSize: 11, fontWeight: 700 }}>All access</span>
                  ) : (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 3 }}>
                      {(u.permissions || []).slice(0,3).map(p => (
                        <span key={p} style={{ background: `${t.accentTertiary}18`, color: t.accentTertiary, padding: "1px 6px", borderRadius: 4, fontSize: 10, fontWeight: 600 }}>{p}</span>
                      ))}
                      {(u.permissions || []).length > 3 && <span style={{ color: t.textMuted, fontSize: 10 }}>+{u.permissions.length - 3}</span>}
                    </div>
                  )}
                </td>
                <td style={{ padding: "12px 14px" }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    {u.role === "admin" && (
                      <button onClick={() => setEditPerms(u.id)} style={{ padding: "5px 9px", background: `${t.accentTertiary}15`, border: `1px solid ${t.accentTertiary}33`, borderRadius: 7, color: t.accentTertiary, fontSize: 11, fontWeight: 600, cursor: "pointer" }}>Perms</button>
                    )}
                    {u.role !== "super_admin" && (
                      <button onClick={() => deleteUser(u.id)} style={{ padding: "5px 8px", background: `${t.accentSecondary}15`, border: `1px solid ${t.accentSecondary}33`, borderRadius: 7, color: t.accentSecondary, cursor: "pointer", display: "flex" }}><Trash2 size={12} /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ─── PROFILE (All roles – User sees only this + Tools) ────────────────────────
const ProfileView = ({ t, currentUser, role }) => {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [saved, setSaved] = useState(false);
  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 680 }}>
      <div>
        <h1 style={{ color: t.text, fontSize: 24, fontWeight: 900, letterSpacing: "-0.5px" }}>My Profile</h1>
        <p style={{ color: t.textSecondary, fontSize: 13, marginTop: 3 }}>Manage your account settings</p>
      </div>
      {/* Avatar + Info */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "24px", display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ position: "relative" }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: t.gradient1, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 24, fontWeight: 900 }}>{currentUser.avatar}</div>
          <div style={{ position: "absolute", bottom: 0, right: 0, width: 24, height: 24, borderRadius: "50%", background: t.accent, border: `2px solid ${t.bgCard}`, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <Camera size={11} color="#fff" />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ color: t.text, fontSize: 18, fontWeight: 800 }}>{currentUser.name}</div>
          <div style={{ color: t.textSecondary, fontSize: 13 }}>{currentUser.email}</div>
          <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
            <Badge color={role === "super_admin" ? "accent" : role === "admin" ? "cyan" : "yellow"} t={t}>{role.replace("_"," ")}</Badge>
            <Badge color="green" t={t}>{currentUser.plan}</Badge>
          </div>
        </div>
      </div>
      {/* Edit Info */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "24px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 18 }}>Account Information</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Full Name</label>
            <input value={name} onChange={e => setName(e.target.value)}
              style={{ width: "100%", padding: "11px 14px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
          <div>
            <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>Email Address</label>
            <input value={email} onChange={e => setEmail(e.target.value)}
              style={{ width: "100%", padding: "11px 14px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
          </div>
        </div>
        <button onClick={handleSave} style={{ marginTop: 16, padding: "10px 24px", background: t.gradient1, border: "none", borderRadius: 9, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 7 }}>
          {saved ? <><CheckCircle size={14} /> Saved!</> : <><Check size={14} /> Save Changes</>}
        </button>
      </div>
      {/* Change Password */}
      <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "24px" }}>
        <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 18 }}>Change Password</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[{ label: "Current Password", val: oldPass, set: setOldPass }, { label: "New Password", val: newPass, set: setNewPass }].map((f, i) => (
            <div key={i}>
              <label style={{ color: t.textSecondary, fontSize: 12, fontWeight: 600, marginBottom: 6, display: "block" }}>{f.label}</label>
              <input value={f.val} onChange={e => f.set(e.target.value)} type="password" placeholder="••••••••"
                style={{ width: "100%", padding: "11px 14px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 9, color: t.text, fontSize: 13, outline: "none", boxSizing: "border-box" }} />
            </div>
          ))}
        </div>
        <button style={{ marginTop: 16, padding: "10px 24px", background: "transparent", border: `1px solid ${t.accent}`, borderRadius: 9, color: t.accent, fontSize: 13, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: 7 }}>
          <Key size={14} /> Update Password
        </button>
      </div>
      {/* Subscription info for users */}
      {role === "user" && (
        <div style={{ background: t.bgCard, border: `1px solid ${t.border}`, borderRadius: 16, padding: "24px" }}>
          <div style={{ color: t.text, fontSize: 15, fontWeight: 700, marginBottom: 14 }}>My Subscription</div>
          <div style={{ background: t.gradient1, borderRadius: 12, padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ color: "rgba(255,255,255,0.75)", fontSize: 11 }}>ACTIVE PLAN</div>
              <div style={{ color: "#fff", fontSize: 18, fontWeight: 900, marginTop: 3 }}>{currentUser.plan}</div>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, marginTop: 4 }}>Renews: June 2, 2026</div>
            </div>
            <button style={{ padding: "9px 16px", background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.35)", borderRadius: 9, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Manage Plan</button>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [role, setRole] = useState(null); // null = logged out
  const [activeView, setActiveView] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const t = isDark ? THEMES.dark : THEMES.light;

  const currentUser = role ? allUsers.find(u => u.role === role) || allUsers[0] : null;

  // Navigation per role
  const navByRole = {
    super_admin: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
      { id: "niches", label: "Niches", icon: <Layers size={17} /> },
      { id: "analytics", label: "Analytics", icon: <BarChart3 size={17} /> },
      { id: "tools", label: "Tools", icon: <Wrench size={17} /> },
      { id: "billing", label: "Billing", icon: <CreditCard size={17} /> },
      { id: "users", label: "Users", icon: <Users size={17} /> },
      { id: "profile", label: "Profile", icon: <User size={17} /> },
    ],
    admin: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={17} /> },
      { id: "niches", label: "Niches", icon: <Layers size={17} /> },
      { id: "analytics", label: "Analytics", icon: <BarChart3 size={17} /> },
      { id: "tools", label: "Tools", icon: <Wrench size={17} /> },
      { id: "profile", label: "Profile", icon: <User size={17} /> },
    ],
    user: [
      { id: "tools", label: "Tools", icon: <Wrench size={17} /> },
      { id: "billing", label: "Subscription", icon: <CreditCard size={17} /> },
      { id: "profile", label: "Profile", icon: <User size={17} /> },
    ],
  };

  const handleLogin = (loginRole) => {
    setRole(loginRole);
    setActiveView(loginRole === "user" ? "tools" : "dashboard");
  };

  if (!role) {
    return (
      <>
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
        <LoginView t={t} onLogin={handleLogin} />
      </>
    );
  }

  const navItems = navByRole[role] || navByRole.user;

  return (
    <div style={{ fontFamily: "'DM Sans', 'Segoe UI', sans-serif", background: t.bg, minHeight: "100vh", display: "flex", color: t.text }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      {/* Sidebar */}
      <div style={{ width: sidebarCollapsed ? 68 : 234, background: t.bgSecondary, borderRight: `1px solid ${t.border}`, display: "flex", flexDirection: "column", transition: "width 0.28s ease", flexShrink: 0, position: "sticky", top: 0, height: "100vh", zIndex: 100 }}>
        <div style={{ padding: "18px 16px", display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${t.border}` }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: t.gradient1, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Zap size={17} color="#fff" fill="#fff" />
          </div>
          {!sidebarCollapsed && <span style={{ fontSize: 17, fontWeight: 900, color: t.text, letterSpacing: "-0.5px", whiteSpace: "nowrap" }}>AutoViral<span style={{ color: t.accent }}>.</span></span>}
        </div>
        {!sidebarCollapsed && (
          <div style={{ padding: "10px 14px", display: "flex", gap: 5, borderBottom: `1px solid ${t.border}` }}>
            <div style={{ background: "#ff000022", border: "1px solid #ff000044", borderRadius: 5, padding: "2px 7px", fontSize: 10, color: "#ff5555", fontWeight: 700, display: "flex", alignItems: "center", gap: 3 }}><Youtube size={9} />YT</div>
            <div style={{ background: `${t.border}`, borderRadius: 5, padding: "2px 7px", fontSize: 10, color: t.textSecondary, fontWeight: 700, display: "flex", alignItems: "center", gap: 3 }}><Music2 size={9} />TT</div>
            <div style={{ marginLeft: "auto" }}>
              <Badge color={role === "super_admin" ? "accent" : role === "admin" ? "cyan" : "yellow"} t={t}>{role.replace("_"," ")}</Badge>
            </div>
          </div>
        )}
        <nav style={{ flex: 1, padding: "10px 8px", display: "flex", flexDirection: "column", gap: 2, overflowY: "auto" }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => setActiveView(item.id)}
              style={{ display: "flex", alignItems: "center", gap: 11, padding: sidebarCollapsed ? "11px" : "10px 13px", borderRadius: 9, background: activeView === item.id ? `${t.accent}18` : "transparent", border: `1px solid ${activeView === item.id ? `${t.accent}44` : "transparent"}`, color: activeView === item.id ? t.accent : t.textSecondary, fontSize: 13, fontWeight: activeView === item.id ? 700 : 500, cursor: "pointer", transition: "all 0.14s", justifyContent: sidebarCollapsed ? "center" : "flex-start", whiteSpace: "nowrap" }}
              onMouseEnter={e => { if (activeView !== item.id) { e.currentTarget.style.background = t.bgTertiary; e.currentTarget.style.color = t.text; }}}
              onMouseLeave={e => { if (activeView !== item.id) { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = t.textSecondary; }}}>
              <span style={{ flexShrink: 0 }}>{item.icon}</span>
              {!sidebarCollapsed && item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: "10px 8px", borderTop: `1px solid ${t.border}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px", borderRadius: 9, background: t.bgTertiary }}>
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: t.gradient1, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 800, flexShrink: 0 }}>{currentUser?.avatar}</div>
            {!sidebarCollapsed && (
              <>
                <div style={{ flex: 1, overflow: "hidden" }}>
                  <div style={{ color: t.text, fontSize: 11, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{currentUser?.name}</div>
                  <div style={{ color: t.textMuted, fontSize: 10 }}>{currentUser?.plan}</div>
                </div>
                <button onClick={() => setRole(null)} style={{ background: "none", border: "none", color: t.textMuted, cursor: "pointer" }}><LogOut size={13} /></button>
              </>
            )}
          </div>
        </div>
      </div>
      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <div style={{ height: 56, background: t.bgSecondary, borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", position: "sticky", top: 0, zIndex: 50 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button onClick={() => setSidebarCollapsed(v => !v)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 7, padding: 6, color: t.textSecondary, cursor: "pointer", display: "flex" }}><Menu size={15} /></button>
            {role !== "user" && (
              <div style={{ position: "relative" }}>
                <Search size={12} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: t.textMuted }} />
                <input placeholder="Search..." style={{ padding: "7px 12px 7px 28px", background: t.bgTertiary, border: `1px solid ${t.border}`, borderRadius: 7, color: t.text, fontSize: 12, outline: "none", width: 200 }} />
              </div>
            )}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {role !== "user" && (
              <button style={{ position: "relative", background: "none", border: `1px solid ${t.border}`, borderRadius: 7, padding: 6, color: t.textSecondary, cursor: "pointer", display: "flex" }}>
                <Bell size={15} />
                <div style={{ position: "absolute", top: 4, right: 4, width: 6, height: 6, borderRadius: "50%", background: t.accentSecondary, border: `2px solid ${t.bgSecondary}` }} />
              </button>
            )}
            <button onClick={() => setIsDark(v => !v)} style={{ background: "none", border: `1px solid ${t.border}`, borderRadius: 7, padding: 6, color: t.textSecondary, cursor: "pointer", display: "flex" }}>
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <div onClick={() => setActiveView("profile")} style={{ width: 30, height: 30, borderRadius: "50%", background: t.gradient1, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 800, cursor: "pointer" }}>{currentUser?.avatar}</div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "26px 30px", overflowY: "auto" }}>
          {activeView === "dashboard" && (role === "super_admin" || role === "admin") && <DashboardView t={t} role={role} />}
          {activeView === "niches" && (role === "super_admin" || role === "admin") && <NichesView t={t} role={role} />}
          {activeView === "analytics" && (role === "super_admin" || role === "admin") && <AnalyticsView t={t} />}
          {activeView === "tools" && <ToolsView t={t} role={role} />}
          {activeView === "billing" && <BillingView t={t} role={role} currentUser={currentUser} />}
          {activeView === "users" && role === "super_admin" && <UsersView t={t} />}
          {activeView === "profile" && <ProfileView t={t} currentUser={currentUser} role={role} />}
          {/* Access denied fallback */}
          {((activeView === "dashboard" || activeView === "niches" || activeView === "analytics") && role === "user") && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, gap: 16 }}>
              <div style={{ width: 64, height: 64, borderRadius: 18, background: `${t.accentSecondary}18`, display: "flex", alignItems: "center", justifyContent: "center" }}><Lock size={28} style={{ color: t.accentSecondary }} /></div>
              <div style={{ color: t.text, fontSize: 18, fontWeight: 800 }}>Access Restricted</div>
              <div style={{ color: t.textSecondary, fontSize: 14, textAlign: "center" }}>This section is not available in your plan.</div>
              <button onClick={() => setActiveView("tools")} style={{ padding: "10px 22px", background: t.gradient1, border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 700, cursor: "pointer" }}>Go to Tools →</button>
            </div>
          )}
          {activeView === "users" && role !== "super_admin" && (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 400, gap: 16 }}>
              <div style={{ width: 64, height: 64, borderRadius: 18, background: `${t.accentSecondary}18`, display: "flex", alignItems: "center", justifyContent: "center" }}><Shield size={28} style={{ color: t.accentSecondary }} /></div>
              <div style={{ color: t.text, fontSize: 18, fontWeight: 800 }}>Super Admin Only</div>
              <div style={{ color: t.textSecondary, fontSize: 14 }}>User management is restricted to Super Admin.</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
