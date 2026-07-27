'use client';
import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { createPortal } from 'react-dom';
import {
	NavigationMenu,
	NavigationMenuContent,
	NavigationMenuItem,
	NavigationMenuLink,
	NavigationMenuList,
	NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { useAuth } from '@/lib/auth';
import {
	Globe,
	Layers,
	UserPlus,
	Users,
	Star,
	Shield,
	BarChart,
	LogOut,
	User,
	Cpu,
	Activity,
	Zap,
	ChevronDown
} from 'lucide-react';

type LinkItem = {
	title: string;
	href: string;
	icon: any;
	description?: string;
};

export function Header() {
	const { user, logout } = useAuth();
	const [open, setOpen] = React.useState(false);
	const scrolled = useScroll(10);

	React.useEffect(() => {
		if (open) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = '';
		}
		return () => {
			document.body.style.overflow = '';
		};
	}, [open]);

	return (
		<header
			className={cn('sticky top-0 z-[100] w-full transition-all duration-500', {
				'py-2': scrolled,
			})}
			style={{
				background: scrolled ? 'rgba(244, 241, 236, 0.88)' : 'transparent',
				backdropFilter: scrolled ? 'blur(16px)' : 'none',
				WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
				borderBottom: scrolled ? '1px solid var(--border-warm)' : '1px solid transparent',
				boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.04)' : 'none',
			}}
		>
			<nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-8">
				<div className="flex items-center gap-12">
					<a href="/" className="flex items-center gap-3 group">
						<div className="mocha-gradient text-white p-2 rounded-xl shadow-teal group-hover:scale-110 transition-transform duration-500">
 <Globe size={22} strokeWidth={2} />
 </div>
 <div className="flex flex-col">
 <span className="font-display font-semibold text-2xl tracking-tight leading-none" style={{ color: 'var(--text-primary)' }}>
   Mesh<span style={{ color: 'var(--accent-primary)' }}>Bank</span>
 </span>
 <span className="text-xs font-semibold mt-1" style={{ color: 'var(--text-muted)' }}>Decentralized Node</span>
 </div>
					</a>
					<NavigationMenu className="hidden lg:flex">
						<NavigationMenuList className="gap-4">
							<NavigationMenuItem>
								<NavigationMenuTrigger className="bg-transparent hover:text-[#0D7A6F] transition-colors text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 Protocol <ChevronDown size={12} className="opacity-40" />
 </NavigationMenuTrigger>
								<NavigationMenuContent>
									<ul className="grid w-[500px] grid-cols-2 gap-2 p-6 glass-card rounded-2xl">
										{productLinks.map((item, i) => (
											<li key={i}>
												<ListItem {...item} />
											</li>
										))}
									</ul>
								</NavigationMenuContent>
							</NavigationMenuItem>
							<NavigationMenuItem>
								<NavigationMenuTrigger className="bg-transparent hover:text-[#0D7A6F] transition-colors text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
 Network <ChevronDown size={12} className="opacity-40" />
 </NavigationMenuTrigger>
								<NavigationMenuContent>
									<div className="grid w-[500px] grid-cols-2 gap-2 p-6 glass-card rounded-2xl">
										<ul className="space-y-2">
											{companyLinks.map((item, i) => (
												<li key={i}>
													<ListItem {...item} />
												</li>
											))}
										</ul>
										<ul className="space-y-1 py-1 px-4 border-l" style={{ borderColor: 'var(--border-warm)' }}>
											{companyLinks2.map((item, i) => (
												<li key={i}>
													<NavigationMenuLink
														href={item.href}
														className="flex p-3 hover:bg-[rgba(13,122,111,0.04)] rounded-xl items-center gap-x-3 text-xs font-semibold transition-all group"
														style={{ color: 'var(--text-secondary)' }}
													>
														<item.icon className="size-4 transition-colors" style={{ color: 'var(--text-muted)' }} />
														<span>{item.title}</span>
													</NavigationMenuLink>
												</li>
											))}
										</ul>
									</div>
								</NavigationMenuContent>
							</NavigationMenuItem>
						</NavigationMenuList>
					</NavigationMenu>
				</div>

				<div className="hidden items-center gap-6 md:flex">
					{user ? (
						<div className="flex items-center gap-4">
 <div className="flex flex-col items-end">
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Local Node</span>
 <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{user.name}</span>
 </div>
						<div className="size-10 mocha-gradient rounded-full p-0.5 shadow-teal">
 <div className="size-full rounded-full flex items-center justify-center text-white font-semibold text-xs" style={{ background: 'var(--accent-primary)' }}>
 {user.name[0]}
 </div>
						</div>
						<Button 
							variant="ghost" 
							size="icon"
							onClick={logout}
							className="text-[#9E9B96] hover:text-destructive hover:bg-destructive/5 transition-all"
						>
							<LogOut size={18} />
						</Button>
						</div>
					) : (
						<div className="flex items-center gap-4">
							<Button variant="ghost" className="text-xs font-semibold">Sign In</Button>
							<Button className="text-xs font-semibold px-8 rounded-full shadow-teal">Join Network</Button>
						</div>
					)}
				</div>

				<Button
					size="icon"
					variant="outline"
					onClick={() => setOpen(!open)}
					className="md:hidden rounded-xl"
					aria-expanded={open}
				>
					<MenuToggleIcon open={open} className="size-6" duration={300} />
				</Button>
			</nav>

			<MobileMenu open={open} className="flex flex-col justify-between gap-8 overflow-y-auto">
				<div className="flex w-full flex-col gap-y-8">
 {user && (
 <div className="p-6 glass-card rounded-2xl flex items-center justify-between group">
 <div className="flex items-center gap-4">
 <div className="mocha-gradient text-white size-12 rounded-xl flex items-center justify-center shadow-teal">
 <User size={24} />
 </div>
 <div className="flex flex-col">
 <span className="font-semibold text-base tracking-tight" style={{ color: 'var(--text-primary)' }}>{user.name}</span>
 <div className="flex items-center gap-2 mt-1">
 <div className="size-1 bg-[#1A9E73] rounded-full animate-pulse" />
 <span className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Active Peer</span>
 </div>
 </div>
 </div>
 <Button variant="ghost" size="icon" onClick={logout} className="text-destructive/40 hover:text-destructive">
 <LogOut size={22} />
 </Button>
 </div>
 )}
 
 <div className="space-y-6">
					 <span className="text-xs font-semibold ml-2" style={{ color: 'var(--text-muted)' }}>Protocol Directives</span>
 <div className="grid gap-3">
					 {productLinks.map((link) => (
						 <ListItem key={link.title} {...link} />
					 ))}
 </div>
 </div>
				</div>
				{!user && (
					<div className="flex flex-col gap-4 pb-12">
						<Button variant="outline" className="w-full py-8 rounded-2xl font-semibold text-xs">Access Terminal</Button>
						<Button className="w-full py-8 rounded-2xl font-semibold text-xs shadow-teal">Initialize Identity</Button>
					</div>
				)}
			</MobileMenu>
		</header>
	);
}

function MobileMenu({ open, children, className, ...props }: any) {
	if (!open || typeof window === 'undefined') return null;

	return createPortal(
		<div
			id="mobile-menu"
			className="fixed top-20 right-0 bottom-0 left-0 z-[100] flex flex-col overflow-hidden md:hidden border-t"
			style={{
				background: 'rgba(244, 241, 236, 0.95)',
				backdropFilter: 'blur(24px)',
				WebkitBackdropFilter: 'blur(24px)',
				borderColor: 'var(--border-warm)',
			}}
		>
			<div className={cn('size-full p-8 animate-fade-up', className)} {...props}>
				{children}
			</div>
		</div>,
		document.body,
	);
}

function ListItem({ title, description, icon: Icon, className, href }: LinkItem & { className?: string }) {
	return (
		<NavigationMenuLink asChild>
			<a href={href} className={cn("flex flex-row gap-4 items-center p-4 rounded-2xl hover:bg-[rgba(13,122,111,0.04)] border border-transparent hover:border-[var(--border-warm)] transition-all duration-300 group", className)}>
				<div className="flex aspect-square size-12 items-center justify-center rounded-xl border transition-all duration-500 shadow-warm" style={{ background: 'rgba(13,122,111,0.06)', borderColor: 'var(--border-warm)' }}>
					<Icon className="size-5 transition-colors" style={{ color: 'var(--accent-primary)' }} />
				</div>
				<div className="flex flex-col">
					<span className="font-semibold text-xs transition-colors" style={{ color: 'var(--text-primary)' }}>{title}</span>
					{description && <span className="text-xs font-medium mt-0.5 transition-colors line-clamp-1" style={{ color: 'var(--text-muted)' }}>{description}</span>}
				</div>
			</a>
		</NavigationMenuLink>
	);
}

const productLinks: LinkItem[] = [
	{ title: 'Offline Banking', href: '#', description: 'Zero-latency local ledger', icon: Cpu },
	{ title: 'POS Terminal', href: '#', description: 'Autonomous merchant node', icon: Layers },
	{ title: 'P2P Protocol', href: '#', description: 'Direct cryptographic exchange', icon: UserPlus },
	{ title: 'Neural Insights', href: '#', description: 'Deep learning wealth analysis', icon: BarChart },
];

const companyLinks: LinkItem[] = [
	{ title: 'Our Manifesto', href: '#', description: 'Privacy-first financial autonomy', icon: Shield },
	{ title: 'Network Status', href: '#', description: 'Global node health monitoring', icon: Activity },
];

const companyLinks2: LinkItem[] = [
	{ title: 'Core Security', href: '#', icon: Shield },
	{ title: 'Protocol Specs', href: '#', icon: Zap },
];

function useScroll(threshold: number) {
	const [scrolled, setScrolled] = React.useState(false);
	React.useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > threshold);
		window.addEventListener('scroll', onScroll);
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	}, [threshold]);
	return scrolled;
}
