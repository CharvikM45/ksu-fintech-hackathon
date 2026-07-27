import React, { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth';
import { 
 ChevronLeft, 
 ArrowUpRight, 
 ArrowDownLeft, 
 Search, 
 Download,
 Receipt,
 Filter,
 Activity
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Transaction {
 id: string;
 amount: number;
 type: string;
 status: string;
 direction: 'sent' | 'received';
 sender_name: string;
 receiver_name: string;
 created_at: string;
 note?: string;
}

export const HistoryView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
 const { user } = useAuth();
 const [transactions, setTransactions] = useState<Transaction[]>([]);
 const [isLoading, setIsLoading] = useState(true);
 const [filter, setFilter] = useState<'all' | 'sent' | 'received'>('all');
 const [search, setSearch] = useState('');

 useEffect(() => {
 const fetchHistory = async () => {
 if (!user) return;
 try {
 const response = await fetch(`http://localhost:5000/api/transactions/${user.id}`);
 const data = await response.json();
 if (data.transactions) {
 setTransactions(data.transactions);
 }
 } catch (error) {
 console.error('Failed to fetch transaction history', error);
 } finally {
 setIsLoading(false);
 }
 };

 fetchHistory();
 }, [user]);

 const filteredTransactions = transactions.filter(txn => {
 const matchesFilter = filter === 'all' || txn.direction === filter;
 const matchesSearch = 
 txn.receiver_name.toLowerCase().includes(search.toLowerCase()) ||
 txn.sender_name.toLowerCase().includes(search.toLowerCase()) ||
 txn.id.toLowerCase().includes(search.toLowerCase()) ||
 (txn.note && txn.note.toLowerCase().includes(search.toLowerCase()));
 return matchesFilter && matchesSearch;
 });

 const formatCurrency = (amount: number) => {
 return new Intl.NumberFormat('en-US', {
 style: 'currency',
 currency: 'USD',
 }).format(amount);
 };

 if (!user) return null;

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
 <Activity size={16} />
 <span className="text-xs font-bold uppercase tracking-wider">Node Analytics</span>
 </div>
 <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Ledger Audit</h1>
 <p className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Audit Trail • {transactions.length} Verified Entries</p>
 </div>

 <div className="flex flex-wrap gap-2 p-1.5 rounded-full border glass-card">
 {(['all', 'sent', 'received'] as const).map((f) => (
 <button
 key={f}
 onClick={() => setFilter(f)}
 className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
 filter === f 
 ? 'bg-[#D4972A] text-white shadow-gold' 
 : 'hover:text-[#D4972A]'
 }`}
 style={{ color: filter === f ? undefined : 'var(--text-secondary)' }}
 >
 {f}
 </button>
 ))}
 </div>
 </div>

 <div className="grid lg:grid-cols-[1fr_300px] gap-8">
 <div className="space-y-4">
 <div className="relative group">
 <Search className="absolute left-5 top-1/2 -translate-y-1/2 size-4 text-[#9E9B96]" />
 <input
 type="text"
 value={search}
 onChange={(e) => setSearch(e.target.value)}
 placeholder="Query sequence hash or identity..."
 className="w-full border rounded-2xl pl-12 pr-6 py-4 font-semibold text-sm outline-none transition-all focus:border-[#D4972A]"
 style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 />
 </div>

 <div className="space-y-3">
 {isLoading ? (
 <div className="p-16 text-center glass-card rounded-2xl">
 <div className="size-10 border-2 border-t-[#D4972A] rounded-full animate-spin mx-auto mb-4" style={{ borderColor: 'var(--border-warm)', borderTopColor: '#D4972A' }} />
 <p className="font-semibold text-xs" style={{ color: 'var(--text-muted)' }}>Accessing Ledger...</p>
 </div>
 ) : filteredTransactions.length === 0 ? (
 <div className="glass-card rounded-2xl p-16 text-center border-dashed">
 <p className="font-semibold text-sm" style={{ color: 'var(--text-muted)' }}>No transactions found matching criteria</p>
 </div>
 ) : (
 filteredTransactions.map((txn) => (
 <div 
 key={txn.id}
 className="flex items-center justify-between p-5 glass-card rounded-2xl hover:border-[#D4972A] transition-all group"
 >
 <div className="flex items-center gap-4">
 <div className={`size-12 flex items-center justify-center rounded-2xl border ${txn.direction === 'sent' ? 'bg-black/5 text-[#1A1A18]' : 'bg-[#D4972A]/10 text-[#D4972A]'}`} style={{ borderColor: 'var(--border-warm)' }}>
 {txn.direction === 'sent' ? <ArrowUpRight className="size-5" /> : <ArrowDownLeft className="size-5" />}
 </div>
 <div>
 <div className="flex items-center gap-2">
 <p className="font-semibold text-sm tracking-tight" style={{ color: 'var(--text-primary)' }}>
 {txn.direction === 'sent' ? txn.receiver_name : txn.sender_name}
 </p>
 <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-muted)' }}>
 {txn.type}
 </span>
 </div>
 <p className="text-xs font-semibold mt-1" style={{ color: 'var(--text-muted)' }}>
 {new Date(txn.created_at).toLocaleDateString()} <span className="opacity-40">•</span> {txn.id.split('-')[0]}...{txn.id.slice(-4)}
 </p>
 {txn.note && (
 <p className="text-xs font-medium mt-1.5 px-2.5 py-1 rounded-lg border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-secondary)' }}>
 {txn.note}
 </p>
 )}
 </div>
 </div>
 <div className="flex flex-col items-end gap-2">
 <p className={`text-xl font-display font-bold ${txn.direction === 'sent' ? '' : 'text-[#D4972A]'}`} style={{ color: txn.direction === 'sent' ? 'var(--text-primary)' : undefined }}>
 {txn.direction === 'sent' ? '-' : '+'}{formatCurrency(txn.amount)}
 </p>
 </div>
 </div>
 ))
 )}
 </div>
 </div>

 <div className="space-y-6">
 <div className="glass-card p-8 rounded-2xl relative overflow-hidden">
 <h3 className="text-lg font-display font-bold tracking-tight mb-6 border-b pb-3" style={{ color: 'var(--text-primary)', borderColor: 'var(--border-warm)' }}>Summaries</h3>
 <div className="space-y-4">
 <div className="space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Total Outflow</span>
 <p className="text-2xl font-display font-bold" style={{ color: 'var(--text-primary)' }}>
 ${transactions.filter(t => t.direction === 'sent').reduce((acc, t) => acc + t.amount, 0).toLocaleString()}
 </p>
 </div>
 <div className="space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Total Inflow</span>
 <p className="text-2xl font-display font-bold text-[#D4972A]">
 ${transactions.filter(t => t.direction === 'received').reduce((acc, t) => acc + t.amount, 0).toLocaleString()}
 </p>
 </div>
 </div>
 <Button className="w-full mt-8 font-semibold text-xs py-6 rounded-full shadow-gold">
 <Download className="size-4 mr-2" /> Export Ledger
 </Button>
 </div>
 
 <div className="p-6 glass-card rounded-2xl border-dashed">
 <div className="flex items-center gap-2 mb-3" style={{ color: 'var(--accent-primary)' }}>
 <Filter className="size-4" />
 <span className="text-xs font-bold uppercase tracking-wider">Node Protocol</span>
 </div>
 <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
 All transactions are cryptographically signed by your private key and validated across mesh network peers.
 </p>
 </div>
 </div>
 </div>
 </div>
 );
};
