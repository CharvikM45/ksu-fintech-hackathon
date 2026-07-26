import React, { useState } from 'react';
import { useAuth } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Globe, ShieldCheck, UserPlus, LogIn, Phone, Lock, User } from 'lucide-react';

export const AuthView: React.FC = () => {
 const { login, register } = useAuth();
 const [isRegistering, setIsRegistering] = useState(false);
 const [isLoading, setIsLoading] = useState(false);
 const [error, setError] = useState<string | null>(null);

 // Form states
 const [name, setName] = useState('');
 const [phone, setPhone] = useState('');
 const [pin, setPin] = useState('');
 const [isVendor, setIsVendor] = useState(false);

 const handleSubmit = async (e: React.FormEvent) => {
 e.preventDefault();
 setIsLoading(true);
 setError(null);

 let result;
 if (isRegistering) {
 result = await register(name, phone, pin, isVendor);
 } else {
 result = await login(phone, pin);
 }

 if (!result.success) {
 setError(result.message);
 setIsLoading(false);
 }
 };

 const handleDemoLogin = async (demoPhone: string, demoPin: string) => {
 setIsLoading(true);
 setError(null);
 const result = await login(demoPhone, demoPin);
 if (!result.success) {
 setError(result.message);
 setIsLoading(false);
 }
 };

 return (
 <div className="min-h-[90vh] flex items-center justify-center p-6 animate-fade-up">
 <div className="w-full max-w-[440px] glass-card p-10 rounded-2xl relative overflow-hidden group">
 
 <div className="flex flex-col items-center mb-8 relative">
 <div className="size-16 mocha-gradient text-white flex items-center justify-center rounded-2xl shadow-teal mb-5">
 <Globe size={32} strokeWidth={1.8} />
 </div>
 <h1 className="text-4xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
   Mesh<span style={{ color: 'var(--accent-primary)' }}>Bank</span>
 </h1>
 <div className="h-0.5 w-12 mt-3 rounded-full" style={{ background: 'var(--border-warm)' }} />
 <p className="font-bold text-xs mt-4 uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
 {isRegistering ? '✦ Initialize Offline Node' : '✦ Secure Protocol Access'}
 </p>
 </div>

 <form onSubmit={handleSubmit} className="space-y-5 relative">
 {isRegistering && (
 <div className="space-y-1.5 animate-in fade-in slide-in-from-top-2 duration-300">
 <label className="text-xs font-semibold ml-1 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <User size={12} /> Full Name
 </label>
 <input
 type="text"
 value={name}
 onChange={(e) => setName(e.target.value)}
 className="w-full border rounded-2xl px-5 py-4 font-semibold outline-none transition-all placeholder:text-[#9E9B96] text-sm focus:border-[#0D7A6F] focus:ring-1 focus:ring-[#0D7A6F]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 placeholder="Identity Name"
 required
 />
 </div>
 )}

 <div className="space-y-1.5">
 <label className="text-xs font-semibold ml-1 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <Phone size={12} /> Phone Identifier
 </label>
 <input
 type="tel"
 value={phone}
 onChange={(e) => setPhone(e.target.value)}
 className="w-full border rounded-2xl px-5 py-4 font-semibold outline-none transition-all placeholder:text-[#9E9B96] text-sm focus:border-[#0D7A6F] focus:ring-1 focus:ring-[#0D7A6F]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 placeholder="e.g. 555-1001"
 required
 />
 </div>

 <div className="space-y-1.5">
 <label className="text-xs font-semibold ml-1 flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 <Lock size={12} /> Secure PIN
 </label>
 <input
 type="password"
 value={pin}
 onChange={(e) => setPin(e.target.value)}
 maxLength={6}
 className="w-full border rounded-2xl px-5 py-4 font-semibold outline-none transition-all placeholder:text-[#9E9B96] text-sm focus:border-[#0D7A6F] focus:ring-1 focus:ring-[#0D7A6F]"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}
 placeholder="••••"
 required
 />
 </div>

 {isRegistering && (
 <div className="flex items-center gap-3 py-2 animate-in fade-in slide-in-from-top-2 duration-400">
 <button
 type="button"
 onClick={() => setIsVendor(!isVendor)}
 className={`size-6 rounded-lg border transition-all flex items-center justify-center ${isVendor ? 'bg-[#0D7A6F] border-[#0D7A6F] text-white' : ''}`}
 style={{ borderColor: 'var(--border-warm)' }}
 >
 {isVendor && <ShieldCheck size={14} strokeWidth={3} />}
 </button>
 <span className="font-semibold text-xs" style={{ color: 'var(--text-secondary)' }}>Register as Vendor Node</span>
 </div>
 )}

 {error && (
 <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-2xl text-xs font-semibold text-center animate-in zoom-in duration-200">
 Error: {error}
 </div>
 )}

 <Button 
 type="submit" 
 disabled={isLoading} 
 className="w-full py-7 text-sm font-semibold rounded-full shadow-teal transition-all duration-300"
 >
 {isLoading ? (
 <span className="flex items-center gap-2">
 <div className="size-4 border border-white/30 border-t-white animate-spin rounded-full" />
 Encrypting...
 </span>
 ) : (
 <span className="flex items-center gap-2">
 {isRegistering ? <UserPlus size={18} /> : <LogIn size={18} />}
 {isRegistering ? 'Genesis Account' : 'Authenticate'}
 </span>
 )}
 </Button>

 <p className="text-center font-semibold text-xs pt-3 leading-loose" style={{ color: 'var(--text-muted)' }}>
 {isRegistering ? 'Already in the network?' : "New to MeshBank?"}{' '}
 <button
 type="button"
 onClick={() => setIsRegistering(!isRegistering)}
 className="font-bold transition-colors underline underline-offset-4"
 style={{ color: 'var(--accent-primary)' }}
 >
 {isRegistering ? 'Sign In' : 'Join Node'}
 </button>
 </p>
 </form>

 {!isRegistering && (
 <div className="mt-8 pt-6 border-t flex flex-col items-center" style={{ borderColor: 'var(--border-warm)' }}>
 <p className="text-xs font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--text-muted)' }}>Quick Demo Entry</p>
 <div className="grid grid-cols-2 gap-3 w-full">
 {[
 { name: 'Alice', phone: '5551001', pin: '1234', icon: '👩', role: 'User' },
 { name: 'Charlie', phone: '5551003', pin: '9999', icon: '☕', role: 'Vendor' }
 ].map((demo) => (
 <button
 key={demo.phone}
 onClick={() => handleDemoLogin(demo.phone, demo.pin)}
 className="group relative flex flex-col items-center p-3 rounded-2xl border transition-all duration-300 hover:border-[#0D7A6F] hover:-translate-y-0.5"
 style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}
 >
 <span className="text-xl mb-1 group-hover:scale-110 transition-transform duration-300">{demo.icon}</span>
 <p className="font-semibold text-xs" style={{ color: 'var(--text-primary)' }}>{demo.name}</p>
 <p className="text-[10px] font-bold mt-0.5" style={{ color: 'var(--text-muted)' }}>{demo.role}</p>
 </button>
 ))}
 </div>
 </div>
 )}
 </div>
 </div>
 );
};
