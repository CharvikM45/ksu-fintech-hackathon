import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { 
 Wallet, 
 Plus, 
 ChevronLeft,
 ShieldCheck,
 CreditCard,
 Zap,
 ArrowUpRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface WalletViewProps {
 onBack: () => void;
}

export const WalletView: React.FC<WalletViewProps> = ({ onBack }) => {
 const { user, refreshUser } = useAuth();
 const [depositAmount, setDepositAmount] = useState('');
 const [isProcessing, setIsProcessing] = useState(false);
 const [success, setSuccess] = useState<string | null>(null);

 const handleDeposit = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!user || !depositAmount) return;

 setIsProcessing(true);
 try {
 const response = await fetch('http://localhost:5000/api/deposit', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({ user_id: user.id, amount: parseFloat(depositAmount) }),
 });
 const data = await response.json();
 if (data.success) {
 await refreshUser();
 setSuccess(`Successfully added $${parseFloat(depositAmount).toFixed(2)} to your wallet!`);
 setDepositAmount('');
 setTimeout(() => setSuccess(null), 5000);
 }
 } catch (error) {
 console.error('Deposit failed', error);
 } finally {
 setIsProcessing(false);
 }
 };

 const formatCurrency = (amount: number) => {
 return new Intl.NumberFormat('en-US', {
 style: 'currency',
 currency: 'USD',
 }).format(amount);
 };

 if (!user) return null;

 return (
 <div className="max-w-2xl mx-auto px-6 py-12 animate-fade-up">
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

 <div className="glass-card rounded-2xl p-10 relative overflow-hidden">
 <div className="flex items-center justify-between mb-10">
 <div className="flex items-center gap-5">
 <div className="mocha-gradient text-white p-4 rounded-2xl shadow-gold">
 <Wallet size={32} strokeWidth={1.8} />
 </div>
 <div className="space-y-1">
 <h1 className="text-3xl font-display font-extrabold tracking-tight leading-none" style={{ color: 'var(--text-primary)' }}>My Wallet</h1>
 <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Secure Node Ledger v1.2</p>
 </div>
 </div>
 <div className="hidden md:block">
 <div className="flex items-center gap-2 px-4 py-2 rounded-full border" style={{ background: 'rgba(212,151,42,0.08)', borderColor: 'var(--border-warm)' }}>
 <ShieldCheck size={14} style={{ color: 'var(--accent-primary)' }} />
 <span className="text-xs font-semibold" style={{ color: 'var(--accent-primary)' }}>Verified Node</span>
 </div>
 </div>
 </div>

 <div className="rounded-2xl p-8 border flex flex-col items-center text-center relative" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
 <span className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Available Liquidity</span>
 <h2 className="text-5xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
 {formatCurrency(user.balance)}
 </h2>
 </div>

 <div className="mt-10 space-y-6">
 <div className="flex items-center justify-between px-2">
 <h3 className="text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 Inject Capital
 </h3>
 <span className="text-xs font-bold" style={{ color: 'var(--text-muted)' }}>Instant Settlement</span>
 </div>
 
 <form onSubmit={handleDeposit} className="space-y-6">
 <div className="relative group">
 <span className="absolute left-6 top-1/2 -translate-y-1/2 font-semibold text-2xl" style={{ color: 'var(--text-muted)' }}>$</span>
 <input
 type="number"
 value={depositAmount}
 onChange={(e) => setDepositAmount(e.target.value)}
 placeholder="0.00"
 step="0.01"
 min="0.01"
 required
 className="w-full border rounded-2xl pl-12 pr-8 py-6 text-3xl font-display font-bold outline-none transition-all focus:border-[#D4972A]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 />
 </div>

 {success && (
 <div className="bg-[#D4972A]/10 border border-[#D4972A]/20 text-[#D4972A] p-5 rounded-2xl text-xs font-semibold text-center animate-fade-up">
 {success}
 </div>
 )}

 <Button 
 type="submit" 
 disabled={isProcessing}
 className="w-full py-7 text-lg font-semibold rounded-full shadow-gold active:scale-[0.98]"
 >
 {isProcessing ? 'Synchronizing...' : 'Initialize Deposit'}
 </Button>
 </form>
 </div>

 <div className="mt-8 pt-8 border-t grid grid-cols-2 gap-4" style={{ borderColor: 'var(--border-warm)' }}>
 <div className="flex flex-col gap-1 p-4 rounded-2xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
 <div className="flex items-center gap-2">
 <CreditCard size={14} style={{ color: 'var(--text-muted)' }} />
 <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Network Status</span>
 </div>
 <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Autonomous Sync Enabled</p>
 </div>
 <div className="flex flex-col gap-1 p-4 rounded-2xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
 <div className="flex items-center gap-2">
 <ArrowUpRight size={14} style={{ color: 'var(--text-muted)' }} />
 <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Total Volume</span>
 </div>
 <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Processing Tier: Alpha</p>
 </div>
 </div>
 </div>
 </div>
 );
};
