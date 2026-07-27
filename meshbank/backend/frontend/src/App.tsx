import React from 'react';
import { AuthProvider, useAuth } from './lib/auth';
import { Header } from './components/ui/header-3';
import { AnimatedAIChat } from './components/ui/animated-ai-chat';
import { AuthView } from './components/views/auth-view';
import { DashboardView } from './components/views/dashboard-view';
import { WalletView } from './components/views/wallet-view';
import { TransferView } from './components/views/transfer-view';
import { ReceiveView } from './components/views/receive-view';
import { HistoryView } from './components/views/history-view';
import { POSView } from './components/views/pos-view';
import { NetworkView } from './components/views/network-view';
import { Button } from './components/ui/button';
import { Globe, Bot } from 'lucide-react';

function AppContent() {
 const { user, isLoading } = useAuth();
 const [currentPage, setCurrentPage] = React.useState('home');

 if (isLoading) {
 return (
 <div className="min-h-screen flex items-center justify-center p-6" style={{ background: 'var(--bg-primary)' }}>
 <div className="glass-card p-12 rounded-2xl flex flex-col items-center space-y-6">
 <div className="size-16 mocha-gradient rounded-2xl flex items-center justify-center text-white shadow-gold animate-pulse">
 <Globe size={32} />
 </div>
 <div className="space-y-2 text-center">
 <p className="font-display font-medium text-sm" style={{ color: 'var(--text-primary)' }}>MeshBank Link</p>
 <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Establishing secure node connection...</p>
 </div>
 </div>
 </div>
 );
 }

 if (!user) {
 return <AuthView />;
 }

 return (
 <div className="min-h-screen font-sans relative overflow-x-hidden" style={{ background: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
 {/* Warm Background Layer — Bankify warm parchment & amber radial glow */}
 <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none" style={{ background: 'var(--bg-primary)' }}>
 {/* Warm gold radial glow top-right */}
 <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full blur-[160px]" style={{ background: 'rgba(212,151,42,0.08)' }} />
 {/* Soft amber glow bottom-left */}
 <div className="absolute bottom-[-10%] left-[-5%] w-[40vw] h-[40vw] rounded-full blur-[140px]" style={{ background: 'rgba(242,201,110,0.07)' }} />
 {/* Warm grid texture overlay */}
 <div className="absolute inset-0 bg-grid-pattern" />
 </div>

 <Header />
 
 <main className="pb-32 relative">
 {currentPage === 'home' && (
 <DashboardView onNavigate={(page) => setCurrentPage(page)} />
 )}

 {currentPage === 'wallet' && (
 <div className="animate-fade-up">
 <WalletView onBack={() => setCurrentPage('home')} />
 </div>
 )}

 {currentPage === 'send' && (
 <div className="animate-fade-up">
 <TransferView onBack={() => setCurrentPage('home')} />
 </div>
 )}

 {currentPage === 'receive' && (
 <div className="animate-fade-up">
 <ReceiveView onBack={() => setCurrentPage('home')} />
 </div>
 )}

 {currentPage === 'history' && (
 <div className="animate-fade-up">
 <HistoryView onBack={() => setCurrentPage('home')} />
 </div>
 )}

 {currentPage === 'pos' && (
 <div className="animate-fade-up">
 <POSView onBack={() => setCurrentPage('home')} />
 </div>
 )}

 {currentPage === 'network' && (
 <div className="animate-fade-up">
 <NetworkView onBack={() => setCurrentPage('home')} />
 </div>
 )}

 {currentPage === 'ai' && (
 <div className="py-12 animate-fade-up">
 <div className="max-w-4xl mx-auto px-6 mb-8 flex justify-between items-center">
 <div className="space-y-1">
 <h2 className="text-3xl font-display font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>Financial Assistant</h2>
 <p className="text-sm" style={{ color: 'var(--text-muted)' }}>MeshBank Analytics Engine</p>
 </div>
 <Button 
 variant="outline" 
 className="rounded-full px-6 py-2" 
 onClick={() => setCurrentPage('home')}
 >
 Return to Node
 </Button>
 </div>
 <AnimatedAIChat />
 </div>
 )}
 </main>

 {/* Floating Action Button for AI Assistant — warm amber gold */}
 {currentPage !== 'ai' && (
   <button 
     onClick={() => setCurrentPage('ai')}
     className="fixed bottom-8 right-8 z-50 size-16 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all duration-300 group"
     style={{
       background: 'var(--accent-primary)',
       boxShadow: '0 4px 20px rgba(212, 151, 42, 0.4)',
     }}
   >
     <Bot className="size-7 text-white relative z-10" />
     <div className="absolute top-0 right-0 size-3 bg-[#F2C96E] rounded-full border-2 border-white animate-pulse" />
   </button>
 )}

 <footer className="border-t py-12 relative z-10" style={{ background: 'var(--bg-dark)', borderColor: 'var(--border-dark)', color: 'var(--text-inverse)' }}>
 <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
 <div className="space-y-4">
 <div className="flex items-center gap-3">
 <div className="mocha-gradient text-white p-2 rounded-lg shadow-sm">MB</div>
 <span className="font-display font-semibold text-lg" style={{ color: 'var(--text-inverse)' }}>MeshBank</span>
 </div>
 <p className="text-sm leading-relaxed max-w-sm" style={{ color: 'var(--text-inverse-2)' }}>
 Decentralized offline financial infrastructure. Engineered for autonomous operation without external dependencies.
 </p>
 </div>
 <div className="flex flex-col md:items-end gap-2 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
 <p>Hackathon Protocol Release v1.2</p>
 <div className="h-px w-24 my-1" style={{ background: 'var(--border-dark)' }} />
 <p>Raspberry Pi Powered Mesh Network</p>
 </div>
 </div>
 </footer>
 </div>
 );
}

function App() {
 return (
 <AuthProvider>
 <AppContent />
 </AuthProvider>
 );
}

export default App;
