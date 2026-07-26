import React, { useEffect, useRef } from 'react';
import { useAuth } from '@/lib/auth';
import { ChevronLeft, Download, Share2, QrCode, Shield, Zap } from 'lucide-react';

interface ReceiveViewProps {
 onBack: () => void;
}

export const ReceiveView: React.FC<ReceiveViewProps> = ({ onBack }) => {
 const { user } = useAuth();
 const canvasRef = useRef<HTMLCanvasElement>(null);

 useEffect(() => {
 if (user && canvasRef.current) {
 generateQR(canvasRef.current, user.qr_data);
 }
 }, [user]);

 const generateQR = (canvas: HTMLCanvasElement, data: string) => {
 const size = 300;
 const ctx = canvas.getContext('2d');
 if (!ctx) return;

 canvas.width = size;
 canvas.height = size;
 
 const moduleCount = 21;
 const moduleSize = size / moduleCount;
 
 const hashString = (str: string) => {
 let hash = 0;
 for (let i = 0; i < str.length; i++) {
 const char = str.charCodeAt(i);
 hash = ((hash << 5) - hash) + char;
 hash = hash & hash;
 }
 return Math.abs(hash);
 };

 const generateBits = (seed: number, count: number) => {
 const bits = [];
 let current = seed;
 for (let i = 0; i < count; i++) {
 current = (current * 1103515245 + 12345) & 0x7fffffff;
 bits.push(current % 3 === 0);
 }
 return bits;
 };

 const drawFinderPattern = (x: number, y: number) => {
 ctx.fillStyle = '#0D7A6F'; // Bankify Teal
 ctx.fillRect(x, y, 7 * moduleSize, 7 * moduleSize);
 ctx.fillStyle = '#FAFAF8'; // Bankify Surface
 ctx.fillRect(x + moduleSize, y + moduleSize, 5 * moduleSize, 5 * moduleSize);
 ctx.fillStyle = '#0D7A6F'; // Bankify Teal
 ctx.fillRect(x + 2 * moduleSize, y + 2 * moduleSize, 3 * moduleSize, 3 * moduleSize);
 };

 const isFinderArea = (row: number, col: number) => {
 if (row < 8 && col < 8) return true;
 if (row < 8 && col >= moduleCount - 8) return true;
 if (row >= moduleCount - 8 && col < 8) return true;
 return false;
 };

 const hash = hashString(data);
 const bits = generateBits(hash, moduleCount * moduleCount);

 ctx.fillStyle = '#FAFAF8'; // Surface background for QR
 ctx.fillRect(0, 0, size, size);

 drawFinderPattern(0, 0);
 drawFinderPattern((moduleCount - 7) * moduleSize, 0);
 drawFinderPattern(0, (moduleCount - 7) * moduleSize);

 ctx.fillStyle = '#0D7A6F'; // Teal
 for (let row = 0; row < moduleCount; row++) {
 for (let col = 0; col < moduleCount; col++) {
 if (isFinderArea(row, col)) continue;
 const idx = row * moduleCount + col;
 if (bits[idx]) {
 ctx.fillRect(col * moduleSize, row * moduleSize, moduleSize - 0.5, moduleSize - 0.5);
 }
 }
 }

 // Logo area
 const centerX = (moduleCount / 2 - 2.5) * moduleSize;
 const centerY = (moduleCount / 2 - 2.5) * moduleSize;
 const logoSize = 5 * moduleSize;
 ctx.fillStyle = '#FAFAF8';
 ctx.fillRect(centerX, centerY, logoSize, logoSize);
 ctx.fillStyle = '#0D7A6F';
 ctx.font = `bold ${logoSize * 0.45}px Syne, sans-serif`;
 ctx.textAlign = 'center';
 ctx.textBaseline = 'middle';
 ctx.fillText('MB', centerX + logoSize/2, centerY + logoSize/2);
 };

 if (!user) return null;

 return (
 <div className="max-w-2xl mx-auto px-6 py-12 animate-fade-up text-center">
 <button 
 onClick={onBack}
 className="group flex items-center gap-3 font-semibold text-xs mb-8 transition-all hover:text-[#0D7A6F] mx-auto md:mx-0"
 style={{ color: 'var(--text-secondary)' }}
 >
 <div className="size-8 rounded-full border flex items-center justify-center transition-all" style={{ borderColor: 'var(--border-warm)' }}>
 <ChevronLeft className="size-4" />
 </div>
 Back to Dashboard
 </button>

 <div className="glass-card rounded-2xl p-10 relative overflow-hidden">
 <div className="space-y-1 mb-8">
 <h1 className="text-3xl font-display font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>Receive Assets</h1>
 <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>Public Node Address v1.2</p>
 </div>

 <div className="relative group mx-auto w-fit mb-8">
 <div className="relative p-2 rounded-2xl shadow-warm border" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-warm)' }}>
 <div className="p-6 rounded-2xl" style={{ background: 'var(--bg-surface)' }}>
 <canvas ref={canvasRef} className="size-48 md:size-56" />
 </div>
 </div>
 <div className="absolute -bottom-3 -right-3 size-10 mocha-gradient text-white rounded-2xl flex items-center justify-center shadow-teal">
 <QrCode size={18} />
 </div>
 </div>

 <div className="space-y-1 mb-8">
 <p className="text-2xl font-display font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>{user.name}</p>
 <p className="text-xs font-mono font-bold break-all max-w-[280px] mx-auto opacity-70" style={{ color: 'var(--text-muted)' }}>
 {user.id}
 </p>
 </div>

 <div className="grid grid-cols-2 gap-4">
 <button className="flex items-center justify-center gap-2 p-4 border rounded-full font-semibold text-xs transition-all hover:border-[#0D7A6F] hover:text-[#0D7A6F]" style={{ borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}>
 <Download className="size-4" /> Save Node Card
 </button>
 <button className="flex items-center justify-center gap-2 p-4 border rounded-full font-semibold text-xs transition-all hover:border-[#0D7A6F] hover:text-[#0D7A6F]" style={{ borderColor: 'var(--border-warm)', color: 'var(--text-primary)' }}>
 <Share2 className="size-4" /> Broadcast Link
 </button>
 </div>

 <div className="mt-8 p-5 rounded-2xl flex items-center gap-4 text-left border" style={{ background: 'var(--bg-primary)', borderColor: 'var(--border-warm)' }}>
 <div className="size-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(13,122,111,0.08)' }}>
 <Shield className="size-5 text-[#0D7A6F]" />
 </div>
 <div className="space-y-0.5">
 <p className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>Peer Discovery Mode</p>
 <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
 Scan to initialize a zero-knowledge transaction over local mesh.
 </p>
 </div>
 </div>
 </div>
 </div>
 );
};
