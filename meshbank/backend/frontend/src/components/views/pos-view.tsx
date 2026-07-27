import React, { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth';
import { 
 Store, 
 ChevronLeft, 
 Wifi, 
 WifiOff, 
 CheckCircle, 
 ShieldCheck,
 Zap,
 Tag,
 CreditCard,
 QrCode,
 Terminal as TerminalIcon,
 RefreshCcw,
 Calendar,
 Users,
 TrendingUp,
 Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export const POSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
 const { user, refreshUser } = useAuth();
 const [amount, setAmount] = useState('0');
 const [note, setNote] = useState('');
 const [isProcessing, setIsProcessing] = useState(false);
 const [isOnline, setIsOnline] = useState(true);
 const [success, setSuccess] = useState<any>(null);
 const [error, setError] = useState<string | null>(null);
 const [isVendor, setIsVendor] = useState(false);
 const [stats, setStats] = useState({
 totalRevenue: 0,
 totalTxns: 0,
 todayRevenue: 0,
 todaySales: 0
 });

 useEffect(() => {
 if (user) {
 setIsVendor(user.is_vendor);
 if (user.is_vendor) {
 fetchStats();
 }
 }
 }, [user]);

 useEffect(() => {
 const handleStatus = () => setIsOnline(navigator.onLine);
 window.addEventListener('online', handleStatus);
 window.addEventListener('offline', handleStatus);
 return () => {
 window.removeEventListener('online', handleStatus);
 window.removeEventListener('offline', handleStatus);
 };
 }, []);

 const fetchStats = async () => {
 if (!user) return;
 try {
 const response = await fetch(`http://localhost:5000/api/transactions/${user.id}`);
 const data = await response.json();
 if (data.transactions) {
 const received = data.transactions.filter((t: any) => t.direction === 'received');
 const today = new Date().toDateString();
 const todayTxns = received.filter((t: any) => new Date(t.created_at).toDateString() === today);
 
 setStats({
 totalRevenue: received.reduce((acc: number, t: any) => acc + t.amount, 0),
 totalTxns: received.length,
 todayRevenue: todayTxns.reduce((acc: number, t: any) => acc + t.amount, 0),
 todaySales: todayTxns.length
 });
 }
 } catch (error) {
 console.error('Failed to fetch POS stats', error);
 }
 };

 const handleToggleVendor = async () => {
 if (!user) return;
 setIsProcessing(true);
 try {
 const response = await fetch(`http://localhost:5000/api/user/${user.id}/toggle-vendor`, {
 method: 'POST'
 });
 const data = await response.json();
 if (data.success) {
 await refreshUser();
 setIsVendor(data.is_vendor === 1);
 }
 } catch (error) {
 console.error('Toggle vendor failed', error);
 } finally {
 setIsProcessing(false);
 }
 };

 const handleNumber = (num: string) => {
 if (amount === '0') setAmount(num);
 else if (amount.includes('.') && amount.split('.')[1].length >= 2) return;
 else setAmount(amount + num);
 };

 const handleDecimal = () => {
 if (!amount.includes('.')) setAmount(amount + '.');
 };

 const handleClear = () => setAmount('0');

 const handleCharge = async () => {
 if (!user || parseFloat(amount) <= 0) return;
 
 setIsProcessing(true);
 setError(null);
 try {
 const response = await fetch('http://localhost:5000/api/pos/charge', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 merchant_id: user.id,
 amount: parseFloat(amount),
 note
 }),
 });
 const data = await response.json();
 if (data.success) {
 setSuccess(data.transaction);
 await refreshUser();
 fetchStats();
 } else {
 setError(data.error || 'Transaction failed');
 }
 } catch (err) {
 setError('Terminal connection error');
 } finally {
 setIsProcessing(false);
 }
 };

 if (!user) return null;

 if (success) {
 return (
 <div className="max-w-md mx-auto px-6 py-24 text-center space-y-12 animate-fade-up">
 <div className="relative mx-auto w-32 h-32">
 <div className="relative size-full glass-card border-[#D4972A]/30 flex items-center justify-center rounded-2xl shadow-warm">
 <CheckCircle className="size-16 text-[#D4972A]" strokeWidth={1.5} />
 </div>
 </div>
 
 <div className="space-y-3">
 <h2 className="text-4xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Funds Secured</h2>
 <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Terminal Session Finalized</p>
 </div>

 <div className="glass-card p-8 rounded-2xl text-left space-y-6 relative overflow-hidden">
 <div className="flex justify-between items-end border-b pb-6" style={{ borderColor: 'var(--border-warm)' }}>
 <div>
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Settlement Amount</span>
 <p className="text-4xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>${success.amount.toFixed(2)}</p>
 </div>
 <div className="text-right">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Auth ID</span>
 <p className="font-mono text-xs font-bold" style={{ color: 'var(--text-secondary)' }}>#{success.id.slice(-8).toUpperCase()}</p>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Node Status</span>
 <p className="text-xs font-bold text-[#D4972A]">Broadcasted</p>
 </div>
 <div className="text-right space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Protocol</span>
 <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>MB-v1.2</p>
 </div>
 </div>
 </div>

 <Button 
 className="w-full py-7 text-lg font-semibold rounded-full shadow-gold" 
 onClick={() => { setSuccess(null); setAmount('0'); setNote(''); }}
 >
 New Sale
 </Button>
 </div>
 );
 }

 return (
 <div className="max-w-5xl mx-auto px-6 py-12 animate-fade-up">
 <button 
 onClick={onBack}
 className="group flex items-center gap-3 font-semibold text-xs mb-8 transition-all hover:text-[#D4972A]"
 style={{ color: 'var(--text-secondary)' }}
 >
 <div className="size-8 rounded-full border flex items-center justify-center transition-all" style={{ borderColor: 'var(--border-warm)' }}>
 <ChevronLeft className="size-4" />
 </div>
 Back to Dashboard
 </button>

 <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
 <div className="space-y-1">
 <div className="flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}>
 <TerminalIcon size={16} />
 <span className="text-xs font-bold uppercase tracking-wider">Node Settlement Terminal</span>
 </div>
 <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>POS Terminal</h1>
 <p className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Merchant Mode • Autonomous Sync v1.2</p>
 </div>

 <div className="flex items-center gap-3 px-5 py-2.5 rounded-full border glass-card">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Status:</span>
 <div className="flex items-center gap-2">
 <div className={`size-2 rounded-full ${isOnline ? 'bg-[#D4972A]' : 'bg-red-500'}`} />
 <span className={`text-xs font-bold ${isOnline ? 'text-[#D4972A]' : 'text-red-500'}`}>
 {isOnline ? 'Mesh Online' : 'Local Only'}
 </span>
 </div>
 </div>
 </div>

 {!isVendor ? (
 <div className="glass-card rounded-3xl p-16 text-center max-w-2xl mx-auto relative overflow-hidden">
 <div className="size-24 mocha-gradient text-white p-6 rounded-3xl shadow-gold mx-auto mb-8 flex items-center justify-center">
 <Store size={48} strokeWidth={1.8} />
 </div>
 <div className="space-y-3 mb-8">
 <h2 className="text-3xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Execute Merchant Protocol</h2>
 <p className="text-xs font-semibold leading-relaxed max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
 Provision your node for high-throughput commercial settlement. Enable real-time POS payments and peer discovery infrastructure.
 </p>
 </div>
 <Button 
 onClick={handleToggleVendor} 
 disabled={isProcessing} 
 className="py-7 px-10 text-base font-semibold rounded-full shadow-gold"
 >
 Initialize Merchant Node
 </Button>
 </div>
 ) : (
 <div className="grid lg:grid-cols-[1fr_360px] gap-8">
 <div className="glass-card rounded-3xl p-8 relative overflow-hidden flex flex-col">
 
 <div className="rounded-2xl p-8 border mb-8 text-right relative shadow-inner" style={{ background: 'var(--bg-dark)', borderColor: 'var(--border-dark)' }}>
 <div className="absolute left-6 top-1/2 -translate-y-1/2 font-display font-bold text-4xl text-white/20">$</div>
 <div className="text-6xl md:text-7xl font-display font-extrabold tracking-tight text-white leading-none">
 {amount}
 </div>
 <div className="mt-4 flex justify-end gap-2 items-center">
 <Tag size={14} className="text-white/40" />
 <input 
 type="text" 
 placeholder="SETTLEMENT NOTE..." 
 value={note}
 onChange={(e) => setNote(e.target.value)}
 className="bg-transparent border-none text-right text-xs font-semibold text-white/70 focus:text-white focus:outline-none placeholder:text-white/30 w-full"
 />
 </div>
 </div>

 <div className="grid grid-cols-3 gap-3 mb-8 flex-1">
 {[1, 2, 3, 4, 5, 6, 7, 8, 9, '.', 0, 'C'].map((val) => (
 <button
 key={val}
 onClick={() => {
 if (val === 'C') handleClear();
 else if (val === '.') handleDecimal();
 else handleNumber(val.toString());
 }}
 className={`flex items-center justify-center p-6 rounded-2xl text-2xl font-display font-bold transition-all border ${
 val === 'C' 
 ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' 
 : 'hover:border-[#D4972A] active:scale-95'
 }`}
 style={{ background: val === 'C' ? undefined : 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: val === 'C' ? undefined : 'var(--text-primary)' }}
 >
 <span>{val}</span>
 </button>
 ))}
 </div>

 {error && (
 <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-2xl text-xs font-semibold text-center mb-6">
 {error}
 </div>
 )}

 <Button 
 onClick={handleCharge}
 disabled={isProcessing || parseFloat(amount) <= 0}
 className="w-full py-8 text-xl font-display font-bold rounded-full shadow-gold group"
 >
 {isProcessing ? 'Synchronizing...' : (
 <span className="flex items-center justify-center gap-3">
 Execute Settlement <Zap className="size-5 animate-pulse" />
 </span>
 )}
 </Button>
 </div>

 <div className="space-y-6">
 <div className="grid grid-cols-2 gap-3">
 {[
 { label: 'Cumulative Revenue', value: stats.totalRevenue, icon: TrendingUp, color: 'text-[#D4972A]' },
 { label: 'Settlement Count', value: stats.totalTxns, icon: TerminalIcon, color: 'text-[#C58B2B]' },
 { label: 'Cycle Yield', value: stats.todayRevenue, icon: Zap, color: 'text-[#D4972A]' },
 { label: 'Peer Contacts', value: stats.todaySales, icon: Users, color: 'text-[#D4972A]' },
 ].map((stat, i) => (
 <div key={i} className="glass-card p-5 rounded-2xl border">
 <div className={`p-2 rounded-lg bg-[rgba(212,151,42,0.08)] w-fit mb-3 ${stat.color}`}>
 <stat.icon size={16} />
 </div>
 <p className="text-xl font-display font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
 {typeof stat.value === 'number' && i !== 1 && i !== 3 ? `$${stat.value.toLocaleString()}` : stat.value}
 </p>
 <p className="text-xs font-semibold mt-1" style={{ color: 'var(--text-muted)' }}>{stat.label}</p>
 </div>
 ))}
 </div>

 <div className="glass-card p-8 rounded-2xl relative overflow-hidden" style={{ background: 'var(--accent-primary)', color: '#fff' }}>
 <div className="relative z-10 space-y-4">
 <div className="flex items-center gap-3">
 <ShieldCheck size={24} />
 <h3 className="text-lg font-display font-bold">Node Config</h3>
 </div>
 <div className="space-y-2 text-xs opacity-90">
 <div className="flex justify-between items-center">
 <span>Merchant Identity</span>
 <span className="font-bold">Verified Protocol</span>
 </div>
 <div className="flex justify-between items-center">
 <span>Edge Mesh Mode</span>
 <span className="font-bold">Autonomous</span>
 </div>
 </div>
 <Button 
 className="w-full bg-white text-[#D4972A] font-semibold text-xs py-5 rounded-full hover:bg-white/90 border-none shadow-none mt-2"
 onClick={handleToggleVendor}
 >
 Deactivate Terminal
 </Button>
 </div>
 </div>

 <div className="p-6 glass-card rounded-2xl border-dashed">
 <div className="flex items-center gap-3 mb-2" style={{ color: 'var(--accent-primary)' }}>
 <Tag className="size-4" />
 <span className="text-xs font-bold uppercase tracking-wider">Tax Compliance</span>
 </div>
 <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
 Offline settlements automatically reconcile when node re-enters mesh range.
 </p>
 </div>
 </div>
 </div>
 )}
 </div>
 );
};
