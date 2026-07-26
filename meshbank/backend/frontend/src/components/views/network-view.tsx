import React from 'react';
import { useAuth } from '@/lib/auth';
import { 
  Activity, 
  ArrowUpRight, 
  ArrowDownRight, 
  Wallet,
  Globe,
  Radio,
  Cpu,
  Network
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NetworkViewProps {
  onBack: () => void;
}

export const NetworkView: React.FC<NetworkViewProps> = ({ onBack }) => {
  const { user } = useAuth();

  const generateRandomNodes = () => {
    return Array.from({length: 8}).map((_, i) => (
      <div key={i} className="flex items-center justify-between p-2.5 border-b last:border-0 hover:bg-[rgba(13,122,111,0.03)] transition-colors rounded" style={{ borderColor: 'var(--border-warm)' }}>
         <div className="flex items-center gap-3">
            <div className={`size-2 rounded-full ${i % 3 === 0 ? 'bg-[#1A9E73] animate-pulse' : 'bg-[#DDD9D2]'}`} />
            <span className="font-mono text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>NODE_{Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
         </div>
         <span className="font-mono text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>{Math.floor(Math.random() * 80 + 10)}ms</span>
      </div>
    ));
  };

  if (!user) return null;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-up">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 relative">
        <div className="space-y-2 z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="px-3 py-1 bg-[#1A9E73]/10 border border-[#1A9E73]/20 rounded-full text-[10px] font-mono text-[#1A9E73] font-bold uppercase flex items-center gap-2">
               <span className="size-1.5 rounded-full bg-[#1A9E73] animate-pulse" />
               Live Telemetry
            </div>
            <span className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>v1.2.4-stable-mesh</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-extrabold tracking-tight leading-none" style={{ color: 'var(--text-primary)' }}>Command Center</h1>
        </div>

        <div className="flex flex-row gap-4 w-full md:w-auto z-10">
           <Button onClick={onBack} variant="outline" className="h-12 rounded-full font-semibold">
             Return to Dashboard
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 relative z-10">
        
        {/* Network Health Module */}
        <div className="glass-card p-8 rounded-3xl flex-1 flex flex-col relative overflow-hidden">
          <div className="flex items-center justify-between mb-6 relative z-10">
             <div className="flex items-center gap-2">
                 <Activity size={20} style={{ color: 'var(--accent-primary)' }} />
                 <h3 className="text-lg font-display font-bold" style={{ color: 'var(--text-primary)' }}>Mesh Network Topology</h3>
             </div>
             <div className="px-3 py-1 bg-[rgba(13,122,111,0.08)] border rounded-full flex items-center gap-2" style={{ borderColor: 'var(--border-warm)' }}>
              <Network className="size-3 text-[#0D7A6F]" />
              <span className="text-xs font-semibold text-[#0D7A6F]">Sync OK</span>
            </div>
          </div>
          
          <div className="flex-1 space-y-6 relative z-10">
             {/* Radar/Grid element */}
             <div className="h-44 w-full rounded-2xl border relative overflow-hidden flex items-center justify-center" style={{ background: 'var(--bg-dark)', borderColor: 'var(--border-dark)' }}>
                <div className="size-24 rounded-full border border-white/20 flex items-center justify-center">
                  <div className="size-12 rounded-full border border-white/40 flex items-center justify-center">
                     <div className="size-3 rounded-full bg-[#7ECFC8] shadow-[0_0_15px_rgba(126,207,200,1)] animate-ping" />
                  </div>
                </div>
                {/* Faux nodes on radar */}
                <div className="absolute top-8 left-12 size-1.5 rounded-full bg-white/50" />
                <div className="absolute bottom-10 right-16 size-2 rounded-full bg-white/80" />
                <div className="absolute top-16 right-10 size-1.5 rounded-full bg-white/30" />
                <div className="absolute bottom-12 left-16 size-1 rounded-full bg-white/40" />
             </div>

             <div className="p-3 rounded-2xl border max-h-60 overflow-y-auto custom-scrollbar" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                {generateRandomNodes()}
             </div>
          </div>
        </div>

        {/* System Metrics */}
        <div className="flex flex-col gap-6">
            <div className="glass-card p-8 rounded-3xl">
               <div className="flex items-center gap-2 mb-6">
                   <Cpu size={20} style={{ color: 'var(--accent-primary)' }} />
                   <h3 className="text-lg font-display font-bold" style={{ color: 'var(--text-primary)' }}>Hardware Telemetry</h3>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1.5 p-4 rounded-2xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                       <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>CPU TEMP</span>
                       <p className="font-mono text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>42.4°C</p>
                       <div className="w-full bg-[#DDD9D2] h-1.5 mt-2 rounded-full overflow-hidden">
                           <div className="w-1/3 bg-[#1A9E73] h-full" />
                       </div>
                   </div>
                   <div className="space-y-1.5 p-4 rounded-2xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                       <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>MEM USAGE</span>
                       <p className="font-mono text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>1.8<span className="text-sm" style={{ color: 'var(--text-muted)' }}>/4.0 GB</span></p>
                       <div className="w-full bg-[#DDD9D2] h-1.5 mt-2 rounded-full overflow-hidden">
                           <div className="w-1/2 bg-[#0D7A6F] h-full" />
                       </div>
                   </div>
                   <div className="space-y-1.5 p-4 rounded-2xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                       <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>LOCAL IO</span>
                       <p className="font-mono text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>14.2<span className="text-sm" style={{ color: 'var(--text-muted)' }}>MB/s</span></p>
                       <div className="w-full bg-[#DDD9D2] h-1.5 mt-2 rounded-full overflow-hidden">
                           <div className="w-1/4 bg-[#D4972A] h-full" />
                       </div>
                   </div>
                   <div className="space-y-1.5 p-4 rounded-2xl border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
                       <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>UPTIME</span>
                       <p className="font-mono text-2xl font-bold text-[#1A9E73]">99.99%</p>
                       <p className="font-mono text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Sys OK</p>
                   </div>
               </div>
            </div>

            <div className="glass-card p-8 rounded-3xl flex-1">
               <div className="flex items-center gap-2 mb-6">
                   <Globe size={20} style={{ color: 'var(--accent-primary)' }} />
                   <h3 className="text-lg font-display font-bold" style={{ color: 'var(--text-primary)' }}>Protocol Status</h3>
               </div>
               <div className="space-y-4">
                  <div className="flex justify-between items-center border-b pb-3" style={{ borderColor: 'var(--border-warm)' }}>
                     <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Blockchain Hash</span>
                     <span className="font-mono text-xs px-2.5 py-1 rounded-full border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}>0xA7F...92C</span>
                  </div>
                  <div className="flex justify-between items-center border-b pb-3" style={{ borderColor: 'var(--border-warm)' }}>
                     <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>P2P Port Allocation</span>
                     <span className="font-mono text-xs px-2.5 py-1 rounded-full border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}>8080 (TCP)</span>
                  </div>
                  <div className="flex justify-between items-center">
                     <span className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Consensus Mode</span>
                     <span className="font-mono text-xs text-[#1A9E73] bg-[#1A9E73]/10 px-2.5 py-1 rounded-full font-bold">Proof of Auth</span>
                  </div>
               </div>
            </div>
        </div>

      </div>
    </div>
  );
};
