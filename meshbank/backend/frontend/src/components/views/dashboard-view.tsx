import React from 'react';
import { useAuth } from '@/lib/auth';
import { 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet,
  Globe,
  Radio,
  Clock,
  CreditCard,
  BarChart3,
  TrendingUp,
  LineChart
} from 'lucide-react';

interface DashboardViewProps {
  onNavigate: (page: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const generateRandomTransactions = () => {
    return Array.from({length: 5}).map((_, i) => (
      <div key={i} className="flex items-center justify-between py-3 border-b last:border-0 hover:bg-[rgba(13,122,111,0.03)] transition-colors rounded px-2" style={{ borderColor: 'var(--border-warm)' }}>
         <div className="flex items-center gap-3">
            <div className={`size-8 rounded-full flex items-center justify-center ${i % 2 === 0 ? 'bg-[#1A9E73]/10 text-[#1A9E73]' : 'bg-red-500/10 text-red-500'}`}>
                {i % 2 === 0 ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{i % 2 === 0 ? 'Recv_Node_' : 'Sent_Node_'}{Math.random().toString(36).substr(2, 4).toUpperCase()}</span>
              <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>{Math.floor(Math.random() * 59 + 1)}m ago</span>
            </div>
         </div>
         <span className={`font-mono text-sm font-bold ${i % 2 === 0 ? 'text-[#1A9E73]' : ''}`} style={{ color: i % 2 === 0 ? undefined : 'var(--text-primary)' }}>
            {i % 2 === 0 ? '+' : '-'}${Math.floor(Math.random() * 400 + 10)}.00
         </span>
      </div>
    ));
  };

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-up">
      {/* Financial Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 relative">
        <div className="space-y-2 z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="px-3 py-1 bg-[rgba(13,122,111,0.08)] border border-[rgba(13,122,111,0.2)] rounded-full text-[10px] font-mono text-[#0D7A6F] font-bold uppercase tracking-wider flex items-center gap-2">
               <span className="size-1.5 rounded-full bg-[#0D7A6F] animate-pulse" />
               Offline Terminal
            </div>
            <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>v1.2.4-stable-mesh</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none" style={{ color: 'var(--text-primary)' }}>Capital Center</h1>
        </div>

        <div className="flex flex-row items-center gap-4 w-full md:w-auto z-10">
           <div className="flex items-center gap-4 p-2 rounded-2xl border pr-6 glass-card">
             <div className="size-12 rounded-xl text-white font-bold text-xl flex items-center justify-center mocha-gradient">
               {user.name.charAt(0).toUpperCase()}
             </div>
             <div className="flex flex-col">
               <span className="text-sm font-bold leading-none mb-1" style={{ color: 'var(--text-primary)' }}>{user.name}</span>
               <span className="text-[10px] font-bold leading-none font-mono tracking-widest" style={{ color: 'var(--text-muted)' }}>USR-{user.id.toString().padStart(6, '0')}</span>
             </div>
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        
        {/* Main Liquidity Hub */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-8 relative overflow-hidden group flex flex-col justify-between min-h-[440px]">
          <div className="relative z-10 flex-1">
            <div className="flex justify-between items-start mb-10">
              <div className="flex items-center gap-4">
                <div className="p-3 border rounded-2xl shadow-sm" style={{ background: 'rgba(13,122,111,0.06)', borderColor: 'var(--border-warm)' }}>
                  <Wallet className="size-6" style={{ color: 'var(--accent-primary)' }} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Total Liquid Assets</h3>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>SYNCED: SECURE</span>
                </div>
              </div>
              <div className="px-3 py-1.5 bg-[#1A9E73]/10 border border-[#1A9E73]/20 text-[#1A9E73] rounded-full flex items-center gap-2">
                <TrendingUp className="size-3" />
                <span className="text-xs font-bold">+14.2% MTD</span>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-6xl md:text-8xl font-display font-extrabold tracking-tighter tabular-nums" style={{ color: 'var(--text-primary)' }}>
                {formatCurrency(user.balance)}
              </h2>
            </div>
            
            {/* Graph Visual */}
            <div className="w-full h-20 mt-6 flex items-end gap-1 opacity-70">
                {Array.from({length: 40}).map((_, i) => (
                    <div 
                        key={i} 
                        className={`w-full rounded-t-sm transition-all duration-500 ease-in-out ${Math.random() > 0.7 ? 'bg-[#0D7A6F]' : 'bg-[#DDD9D2]'}`} 
                        style={{ height: `${Math.max(12, Math.random() * 100)}%` }} 
                    />
                ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8 relative z-10">
             <button onClick={() => onNavigate('send')} className="h-14 flex items-center justify-center gap-3 bg-[#0D7A6F] text-white font-bold text-base rounded-2xl transition-all shadow-teal hover:bg-[#0A6159] hover:-translate-y-0.5">
                <ArrowUpRight size={20} />
                Execute Transfer
             </button>
             <button onClick={() => onNavigate('receive')} className="h-14 flex items-center justify-center gap-3 border font-bold text-base rounded-2xl transition-all hover:bg-[rgba(13,122,111,0.04)]" style={{ borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}>
                <ArrowDownRight size={20} />
                Generate Request
             </button>
          </div>
        </div>

        {/* Analytics Sidebar */}
        <div className="flex flex-col gap-6">
           
          {/* 24H Capital Flow */}
          <div className="glass-card p-6 rounded-3xl flex-1 flex flex-col">
            <div className="flex items-center gap-2 mb-6" style={{ color: 'var(--text-secondary)' }}>
               <BarChart3 size={18} style={{ color: 'var(--accent-primary)' }} />
               <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>24H Capital Flow</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 rounded-2xl border space-y-1" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>INFLOW</span>
                    <p className="font-mono text-lg font-bold text-[#1A9E73]">+$1,240</p>
                </div>
                <div className="p-4 rounded-2xl border space-y-1" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                    <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>OUTFLOW</span>
                    <p className="font-mono text-lg font-bold" style={{ color: 'var(--text-secondary)' }}>-$430</p>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-4 pt-4 border-t" style={{ borderColor: 'var(--border-warm)' }}>
               <LineChart size={18} style={{ color: 'var(--accent-primary)' }} />
               <h3 className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Recent Settlements</h3>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-1 max-h-48">
                {generateRandomTransactions()}
            </div>
          </div>

          {/* Navigation Items */}
          <div className="glass-card p-6 rounded-3xl flex flex-col gap-3">
             <button onClick={() => onNavigate('network')} className="w-full flex items-center justify-between p-4 rounded-xl border hover:bg-[rgba(13,122,111,0.04)] transition-all group" style={{ borderColor: 'var(--border-warm)' }}>
                 <div className="flex items-center gap-3">
                   <Radio size={18} className="text-[#0D7A6F]" />
                   <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Node Telemetry</span>
                 </div>
                 <div className="flex items-center gap-2">
                     <span className="font-mono text-[10px] text-[#1A9E73] bg-[#1A9E73]/10 px-2 py-0.5 rounded font-bold">SYNCED</span>
                     <ArrowUpRight size={14} style={{ color: 'var(--text-muted)' }} />
                 </div>
             </button>

             <button onClick={() => onNavigate('pos')} className="w-full flex items-center justify-between p-4 rounded-xl border hover:bg-[rgba(13,122,111,0.04)] transition-all group" style={{ borderColor: 'var(--border-warm)' }}>
                 <div className="flex items-center gap-3">
                   <CreditCard size={18} className="text-[#D4972A]" />
                   <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Vendor POS Terminal</span>
                 </div>
                 <ArrowUpRight size={14} style={{ color: 'var(--text-muted)' }} />
             </button>

             <button onClick={() => onNavigate('history')} className="w-full flex items-center justify-between p-4 rounded-xl border hover:bg-[rgba(13,122,111,0.04)] transition-all group" style={{ borderColor: 'var(--border-warm)' }}>
                 <div className="flex items-center gap-3">
                   <Clock size={18} style={{ color: 'var(--text-muted)' }} />
                   <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Full Ledger Audit</span>
                 </div>
                 <ArrowUpRight size={14} style={{ color: 'var(--text-muted)' }} />
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};
