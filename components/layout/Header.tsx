'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ConnectButton } from '@/components/shared/ConnectButton';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { useAccount } from 'wagmi';

interface NavItem {
  name: string;
  href: string;
  external?: boolean;
  isHash?: boolean;
}

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { isConnected } = useAccount();

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Landing page navigation (wallet not connected)
  const landingNavItems: NavItem[] = [
    { name: 'Home', href: '/' },
    { name: 'Features', href: '/#features', isHash: true },
    { name: 'How It Works', href: '/#how-it-works', isHash: true },
    { name: 'Docs', href: 'https://docs.levera.finance', external: true },
  ];

  // App navigation (wallet connected)
  const appNavItems: NavItem[] = [
    { name: 'Dashboard', href: '/' },
    { name: 'Pools', href: '/pools' },
    { name: 'Margin Trading', href: '/margin' },
    { name: 'Faucet', href: '/faucet' },
  ];

  // Use landing nav during hydration, then switch to connected state
  const currentNavItems = !mounted ? landingNavItems : isConnected ? appNavItems : landingNavItems;
  const isActive = (href: string) => pathname === href;

  return (
    <nav className='sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border/20 navbar-glow'>
      <div className='absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5 pointer-events-none'></div>
      <div className='container mx-auto px-4 lg:px-8 relative z-10'>
        <div className='flex h-20 items-center justify-between'>
          <Link href='/' className='flex items-center gap-3 group'>
            <div className='relative h-10 w-10 rounded-xl overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all duration-300'>
              <Image src='/levera-temp-logo.png' alt='Levera Logo' fill className='object-contain' priority />
            </div>
            <div className='flex flex-col'>
              <span className='text-2xl font-black text-foreground tracking-tight'>Levera</span>
              <span className='text-xs text-muted-foreground font-medium -mt-1'>FINANCE</span>
            </div>
          </Link>

          <div className='hidden md:flex items-center gap-2'>
            {currentNavItems.map(item => {
              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='relative px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 inline-flex items-center gap-2 hover:bg-muted/30 border border-transparent hover:border-border/30'
                  >
                    {item.name}
                    <ExternalLink className='size-3' />
                  </a>
                );
              }

              if (item.isHash) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className='relative px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 hover:bg-muted/30 border border-transparent hover:border-border/30'
                    onClick={e => {
                      e.preventDefault();
                      const target = document.querySelector(
                        item.href.split('#')[1] ? `#${item.href.split('#')[1]}` : item.href,
                      );
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                  >
                    {item.name}
                  </a>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border nav-item-glow',
                    isActive(item.href)
                      ? 'text-foreground bg-primary/10 border-primary/30 shadow-sm'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/30 border-transparent hover:border-border/30',
                  )}
                >
                  <span className='relative z-10'>{item.name}</span>
                  {isActive(item.href) && (
                    <div className='absolute inset-0 rounded-full bg-primary/5 ring-1 ring-primary/20'></div>
                  )}
                </Link>
              );
            })}
          </div>

          <div className='hidden md:flex items-center gap-3'>
            <ThemeToggle />
            <div className='w-px h-6 bg-border/30'></div>
            <ConnectButton />
          </div>

          <button
            className='md:hidden p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-colors border border-transparent hover:border-border/30'
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label='Toggle menu'
          >
            {isMobileMenuOpen ? <X className='size-5' /> : <Menu className='size-5' />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className='md:hidden absolute top-20 left-4 right-4 bg-background/95 backdrop-blur-xl border border-border/30 rounded-2xl shadow-xl overflow-hidden'>
            <div className='p-4 space-y-2'>
              {currentNavItems.map(item => {
                if (item.external) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all duration-200 border border-transparent hover:border-border/30'
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.name}
                      <ExternalLink className='size-4 ml-auto' />
                    </a>
                  );
                }

                if (item.isHash) {
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      className='block px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-all duration-200 border border-transparent hover:border-border/30'
                      onClick={e => {
                        e.preventDefault();
                        setIsMobileMenuOpen(false);
                        const target = document.querySelector(
                          item.href.split('#')[1] ? `#${item.href.split('#')[1]}` : item.href,
                        );
                        if (target) {
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {item.name}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'block px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 border',
                      isActive(item.href)
                        ? 'text-foreground bg-primary/10 border-primary/30'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted/30 border-transparent hover:border-border/30',
                    )}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}

              <div className='border-t border-border/30 mt-4 pt-4'>
                <div className='flex items-center justify-between'>
                  <ThemeToggle />
                  <ConnectButton />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
