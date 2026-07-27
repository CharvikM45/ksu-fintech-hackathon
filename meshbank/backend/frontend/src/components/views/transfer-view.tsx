import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { 
 Send, 
 ChevronLeft,
 Phone,
 DollarSign, 
 PenTool,
 Lock,
 CheckCircle,
 QrCode,
 Shield,
 Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface TransferViewProps {
 onBack: () => void;
}

export const TransferView: React.FC<TransferViewProps> = ({ onBack }) => {
 const { user, refreshUser } = useAuth();
 const [recipientPhone, setRecipientPhone] = useState('');
 const [amount, setAmount] = useState('');
 const [note, setNote] = useState('');
 const [pin, setPin] = useState('');
 
 const [isProcessing, setIsProcessing] = useState(false);
 const [error, setError] = useState<string | null>(null);
 const [success, setSuccess] = useState<any>(null);

 const handleTransfer = async (e: React.FormEvent) => {
 e.preventDefault();
 if (!user) return;

 setIsProcessing(true);
 setError(null);

 try {
 const response = await fetch('http://localhost:5000/api/transfer', {
 method: 'POST',
 headers: { 'Content-Type': 'application/json' },
 body: JSON.stringify({
 sender_id: user.id,
 receiver_phone: recipientPhone,
 amount: parseFloat(amount),
 pin,
 note
 }),
 });
 const data = await response.json();
 
 if (data.success) {
 setSuccess(data.transaction);
 await refreshUser();
 } else {
 setError(data.error || 'Transfer failed');
 }
 } catch (err) {
 setError('Connection to offline network lost');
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
 <h2 className="text-4xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Protocol Executed</h2>
 <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Cryptographic Handshake Successful</p>
 </div>

 <div className="glass-card p-8 rounded-2xl text-left space-y-6 relative overflow-hidden">
 <div className="flex justify-between items-end border-b pb-4" style={{ borderColor: 'var(--border-warm)' }}>
 <div className="space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Recipient Node</span>
 <p className="font-semibold text-sm tracking-tight" style={{ color: 'var(--text-primary)' }}>{success.receiver}</p>
 </div>
 <div className="text-right">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Settlement</span>
 <p className="text-2xl font-display font-bold tracking-tight text-[#D4972A]">-${success.amount.toFixed(2)}</p>
 </div>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <div className="space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Network Hash</span>
 <p className="font-mono text-xs font-bold truncate" style={{ color: 'var(--text-secondary)' }}>{success.id}</p>
 </div>
 <div className="text-right space-y-1">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Status</span>
 <div className="flex justify-end">
 <span className="bg-[#D4972A]/10 text-[#D4972A] px-2 py-0.5 rounded text-xs font-semibold border border-[#D4972A]/20">
 {success.status}
 </span>
 </div>
 </div>
 </div>
 </div>

 <Button 
 className="w-full py-7 text-lg font-semibold rounded-full shadow-gold" 
 onClick={onBack}
 >
 Return to Terminal
 </Button>
 </div>
 );
 }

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
 <div className="flex items-center gap-5 mb-10">
 <div className="mocha-gradient text-white p-4 rounded-2xl shadow-gold">
 <Send size={32} strokeWidth={1.8} />
 </div>
 <div className="space-y-1">
 <h1 className="text-3xl font-display font-extrabold tracking-tight leading-none" style={{ color: 'var(--text-primary)' }}>P2P Transfer</h1>
 <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Direct Cryptographic Exchange</p>
 </div>
 </div>

 <form onSubmit={handleTransfer} className="space-y-6">
 <div className="grid md:grid-cols-2 gap-6">
 <div className="space-y-2">
 <label className="text-xs font-semibold ml-1 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <Phone size={12} style={{ color: 'var(--text-muted)' }} /> Peer Identity
 </label>
 <input
 type="tel"
 value={recipientPhone}
 onChange={(e) => setRecipientPhone(e.target.value)}
 placeholder="000-000-0000"
 required
 className="w-full border rounded-2xl px-5 py-4 font-semibold outline-none transition-all placeholder:text-[#9E9B96] text-sm focus:border-[#D4972A]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 />
 </div>

 <div className="space-y-2">
 <label className="text-xs font-semibold ml-1 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <DollarSign size={12} style={{ color: 'var(--text-muted)' }} /> Transfer Amount
 </label>
 <input
 type="number"
 value={amount}
 onChange={(e) => setAmount(e.target.value)}
 placeholder="0.00"
 step="0.01"
 min="0.01"
 required
 className="w-full border rounded-2xl px-5 py-4 font-semibold outline-none transition-all placeholder:text-[#9E9B96] text-sm focus:border-[#D4972A]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 />
 </div>
 </div>

 <div className="space-y-2">
 <label className="text-xs font-semibold ml-1 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <PenTool size={12} style={{ color: 'var(--text-muted)' }} /> Protocol Note
 </label>
 <input
 type="text"
 value={note}
 onChange={(e) => setNote(e.target.value)}
 placeholder="Encrypted reference tag..."
 className="w-full border rounded-2xl px-5 py-4 font-semibold outline-none transition-all placeholder:text-[#9E9B96] text-sm focus:border-[#D4972A]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 />
 </div>

 <div className="pt-6 border-t space-y-3" style={{ borderColor: 'var(--border-warm)' }}>
 <label className="text-xs font-semibold ml-1 flex items-center justify-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <Lock size={12} style={{ color: 'var(--text-muted)' }} /> Authorize with Node PIN
 </label>
 <input
 type="password"
 value={pin}
 onChange={(e) => setPin(e.target.value)}
 placeholder="••••"
 maxLength={6}
 required
 className="max-w-[200px] mx-auto block w-full border rounded-2xl px-5 py-4 font-bold text-center text-xl outline-none transition-all focus:border-[#D4972A]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 />
 </div>

 {error && (
 <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-2xl text-xs font-semibold text-center">
 {error}
 </div>
 )}

 <Button 
 type="submit" 
 disabled={isProcessing}
 className="w-full py-7 text-lg font-semibold rounded-full shadow-gold active:scale-[0.98]"
 >
 {isProcessing ? 'Validating Nodes...' : 'Execute Protocol'}
 </Button>
 </form>

 <div className="mt-8 flex items-center justify-center gap-8 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
 <div className="flex items-center gap-2">
 <Shield size={14} />
 <span>End-to-End</span>
 </div>
 <div className="flex items-center gap-2">
 <Zap size={14} />
 <span>Sub-Second</span>
 </div>
 <div className="flex items-center gap-2">
 <QrCode size={14} />
 <span>Mesh Link</span>
 </div>
 </div>
 </div>
 </div>
 );
};
