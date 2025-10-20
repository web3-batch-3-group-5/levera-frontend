'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/shared/Button';
import { Dashboard } from '@/components/dashboard/Dashboard';
import {
  ArrowRight,
  Zap,
  Shield,
  TrendingUp,
  BarChart3,
  Lock,
  Globe,
  Rocket,
  Users,
  DollarSign,
  Target,
  Layers,
  Brain,
  Activity,
} from 'lucide-react';
import { useAccount } from 'wagmi';

export default function HomePage() {
  const router = useRouter();
  const { isConnected } = useAccount();

  return (
    <main className='relative min-h-screen overflow-hidden'>
      {/* Dynamic Background */}
      <div className='fixed inset-0 gradient-hero'></div>
      <div className='fixed inset-0 hero-gradient'></div>
      <div className='floating-elements'></div>

      {/* Pink Glow Orbs */}
      <div className='absolute top-20 left-10 w-64 h-64 pink-glow rounded-full blur-3xl opacity-20 animate-pulse'></div>
      <div className='absolute bottom-20 right-10 w-48 h-48 pink-glow rounded-full blur-3xl opacity-15 animate-pulse [animation-delay:1.5s]'></div>

      {/* Hero Section with Split Layout */}
      <section className='relative z-10 min-h-screen flex items-center'>
        <div className='container mx-auto px-4 lg:px-16'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            {/* Left Content */}
            <div className='space-y-8'>
              <div className='slide-up'>
                <div className='inline-flex items-center gap-2 px-4 py-2 neon-border rounded-full mb-6'>
                  <Brain className='size-4 text-primary' />
                  <span className='text-sm font-medium'>AI-Powered DeFi Protocol</span>
                </div>

                <h1 className='text-5xl lg:text-7xl font-black leading-tight mb-6'>
                  <span className='cyber-text'>Leverage</span>
                  <br />
                  <span className='gradient-text'>Everything</span>
                </h1>

                <p className='text-xl text-muted-foreground mb-8 max-w-lg'>
                  The most advanced permissionless margin trading protocol.
                  <span className='text-foreground font-semibold'>
                    {' '}
                    No limits, no approval, infinite possibilities.
                  </span>
                </p>
              </div>

              <div className='slide-up slide-up-delay-1 flex flex-col sm:flex-row gap-4'>
                <Button
                  size='lg'
                  onClick={() => router.push(isConnected ? '/margin' : '/pools')}
                  className='gap-2 px-8 py-4 text-lg pink-pulse group gradient-primary border-0 text-white'
                >
                  <Rocket className='size-5 group-hover:scale-110 transition-transform' />
                  Start Trading
                  <ArrowRight className='size-5 group-hover:translate-x-1 transition-transform' />
                </Button>
                <Button
                  variant='outline'
                  size='lg'
                  onClick={() => window.open('https://docs.levera.finance', '_blank')}
                  className='gap-2 px-8 py-4 text-lg neon-border'
                >
                  <Globe className='size-5' />
                  Learn More
                </Button>
              </div>

              <div className='slide-up slide-up-delay-2 grid grid-cols-3 gap-6 pt-8'>
                <div className='bg-card p-4 rounded-2xl text-center border border-primary/20'>
                  <div className='text-2xl font-bold text-primary mb-1'>3x</div>
                  <div className='text-xs text-muted-foreground'>Leverage</div>
                  <div className='h-1 mt-2 bg-primary/20 rounded-full overflow-hidden'>
                    <div className='h-full w-3/4 bg-primary rounded-full'></div>
                  </div>
                </div>
                <div className='bg-card p-4 rounded-2xl text-center border border-primary/20'>
                  <div className='text-2xl font-bold text-primary mb-1'>0%</div>
                  <div className='text-xs text-muted-foreground'>Fees</div>
                  <div className='h-1 mt-2 bg-primary/20 rounded-full overflow-hidden'>
                    <div className='h-full w-full bg-primary rounded-full'></div>
                  </div>
                </div>
                <div className='bg-card p-4 rounded-2xl text-center border border-primary/20'>
                  <div className='text-2xl font-bold text-primary mb-1'>∞</div>
                  <div className='text-xs text-muted-foreground'>Assets</div>
                  <div className='h-1 mt-2 bg-primary/20 rounded-full overflow-hidden'>
                    <div className='h-full w-full bg-primary rounded-full'></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Content - Interactive Dashboard Preview */}
            <div className='slide-up slide-up-delay-3 relative'>
              {isConnected ? (
                <div className='bg-card rounded-3xl p-6 border border-border shadow-xl'>
                  <Dashboard />
                </div>
              ) : (
                <div className='bg-card rounded-3xl p-8 border border-border shadow-xl'>
                  <div className='text-center mb-6'>
                    <Activity className='size-12 text-primary mx-auto mb-4' />
                    <h3 className='text-2xl font-bold mb-2'>Live Trading Dashboard</h3>
                    <p className='text-muted-foreground'>Connect your wallet to access real-time trading data</p>
                  </div>
                  <div className='space-y-4'>
                    <div className='flex justify-between items-center p-3 bg-muted/30 rounded-xl'>
                      <span className='text-sm'>Total Volume</span>
                      <span className='font-bold text-primary'>$2.4M</span>
                    </div>
                    <div className='flex justify-between items-center p-3 bg-muted/30 rounded-xl'>
                      <span className='text-sm'>Active Positions</span>
                      <span className='font-bold text-primary'>1,247</span>
                    </div>
                    <div className='flex justify-between items-center p-3 bg-muted/30 rounded-xl'>
                      <span className='text-sm'>TVL</span>
                      <span className='font-bold text-primary'>$8.9M</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Bento Grid Layout */}
      <section id='features' className='relative z-10 py-24 gradient-hero'>
        <div className='container mx-auto px-4 lg:px-16'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl lg:text-6xl font-black mb-6'>
              Why Choose <span className='gradient-text'>Levera</span>?
            </h2>
            <p className='text-xl text-muted-foreground max-w-3xl mx-auto'>
              Built for the future of finance with cutting-edge technology and user-first design
            </p>
          </div>

          <div className='bento-grid max-w-7xl mx-auto'>
            {/* Large Feature Card */}
            <div className='bento-item-lg glass-card p-8 rounded-3xl group hover:scale-[1.02] transition-all shadow-lg'>
              <div className='flex items-start gap-6'>
                <div className='feature-icon p-4 rounded-2xl'>
                  <BarChart3 className='size-8 text-white' />
                </div>
                <div className='flex-1'>
                  <h3 className='text-3xl font-bold mb-4'>Advanced Trading Engine</h3>
                  <p className='text-muted-foreground text-lg mb-6 leading-relaxed'>
                    Powered by sophisticated algorithms that optimize execution, minimize slippage, and provide
                    real-time risk assessment for every position.
                  </p>
                  <div className='grid grid-cols-2 gap-4'>
                    <div className='bg-muted/30 p-4 rounded-xl'>
                      <div className='text-sm text-muted-foreground'>Execution Speed</div>
                      <div className='text-xl font-bold text-primary'>~200ms</div>
                    </div>
                    <div className='bg-muted/30 p-4 rounded-xl'>
                      <div className='text-sm text-muted-foreground'>Max Slippage</div>
                      <div className='text-xl font-bold text-primary'>&lt; 0.1%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className='glass-card p-6 rounded-3xl group hover:scale-105 transition-all shadow-lg'>
              <div className='feature-icon p-3 rounded-xl mb-4'>
                <Lock className='size-6 text-white' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Non-Custodial</h3>
              <p className='text-muted-foreground text-sm'>
                Your assets remain in your wallet. Complete control, zero counterparty risk.
              </p>
            </div>

            <div className='glass-card p-6 rounded-3xl group hover:scale-105 transition-all shadow-lg'>
              <div className='feature-icon p-3 rounded-xl mb-4'>
                <Zap className='size-6 text-white' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Lightning Fast</h3>
              <p className='text-muted-foreground text-sm'>
                Sub-second transaction confirmations on optimized Layer 2 networks.
              </p>
            </div>

            <div className='glass-card p-6 rounded-3xl group hover:scale-105 transition-all shadow-lg'>
              <div className='feature-icon p-3 rounded-xl mb-4'>
                <DollarSign className='size-6 text-white' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Zero Fees</h3>
              <p className='text-muted-foreground text-sm'>
                No trading fees, no hidden costs. Pay only network gas fees.
              </p>
            </div>

            <div className='glass-card p-6 rounded-3xl group hover:scale-105 transition-all shadow-lg'>
              <div className='feature-icon p-3 rounded-xl mb-4'>
                <Users className='size-6 text-white' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Community Driven</h3>
              <p className='text-muted-foreground text-sm'>
                Governed by token holders with transparent, democratic decision-making.
              </p>
            </div>

            <div className='glass-card p-6 rounded-3xl group hover:scale-105 transition-all shadow-lg'>
              <div className='feature-icon p-3 rounded-xl mb-4'>
                <Target className='size-6 text-white' />
              </div>
              <h3 className='text-xl font-bold mb-3'>Smart Risk Management</h3>
              <p className='text-muted-foreground text-sm'>
                AI-powered risk assessment with automated position protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trading Options Section */}
      <section id='how-it-works' className='relative z-10 py-24'>
        <div className='container mx-auto px-4 lg:px-16'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl lg:text-6xl font-black mb-6'>
              Three Ways to <span className='gradient-text'>Grow</span>
            </h2>
            <p className='text-xl text-muted-foreground max-w-3xl mx-auto'>
              Whether you're earning passive income or actively trading, Levera adapts to your strategy
            </p>
          </div>

          <div className='grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            <div className='group glass-card p-8 rounded-3xl hover:scale-105 transition-all duration-500 shadow-lg'>
              <div className='text-center'>
                <div className='feature-icon p-6 rounded-2xl mx-auto mb-6 group-hover:scale-110 transition-transform'>
                  <Layers className='size-8 text-white' />
                </div>
                <h3 className='text-2xl font-bold mb-4'>Supply & Earn</h3>
                <p className='text-muted-foreground mb-6 leading-relaxed'>
                  Deposit your assets into liquidity pools and earn competitive yields. Set-and-forget passive income
                  generation.
                </p>
                <div className='space-y-3 mb-8'>
                  <div className='flex justify-between text-sm'>
                    <span>Current APY</span>
                    <span className='font-bold text-primary'>12.5%</span>
                  </div>
                  <div className='flex justify-between text-sm'>
                    <span>Risk Level</span>
                    <span className='text-green-500'>Low</span>
                  </div>
                </div>
                <Button
                  variant='outline'
                  onClick={() => router.push('/pools')}
                  className='w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors'
                >
                  Explore Pools
                </Button>
              </div>
            </div>

            <div className='group glass-card p-8 rounded-3xl hover:scale-105 transition-all duration-500 shadow-lg'>
              <div className='text-center'>
                <div className='feature-icon p-6 rounded-2xl mx-auto mb-6 group-hover:scale-110 transition-transform'>
                  <TrendingUp className='size-8 text-white' />
                </div>
                <h3 className='text-2xl font-bold mb-4'>Leverage Trade</h3>
                <p className='text-muted-foreground mb-6 leading-relaxed'>
                  Amplify your trading power with up to 3x leverage. Advanced tools for sophisticated trading
                  strategies.
                </p>
                <div className='space-y-3 mb-8'>
                  <div className='flex justify-between text-sm'>
                    <span>Max Leverage</span>
                    <span className='font-bold text-primary'>3x</span>
                  </div>
                  <div className='flex justify-between text-sm'>
                    <span>Risk Level</span>
                    <span className='text-orange-500'>High</span>
                  </div>
                </div>
                <Button onClick={() => router.push('/margin')} className='w-full gradient-primary border-0 text-white'>
                  Start Trading
                </Button>
              </div>
            </div>

            <div className='group glass-card p-8 rounded-3xl hover:scale-105 transition-all duration-500 shadow-lg'>
              <div className='text-center'>
                <div className='feature-icon p-6 rounded-2xl mx-auto mb-6 group-hover:scale-110 transition-transform'>
                  <Shield className='size-8 text-white' />
                </div>
                <h3 className='text-2xl font-bold mb-4'>Create Pools</h3>
                <p className='text-muted-foreground mb-6 leading-relaxed'>
                  Launch your own lending pools with custom parameters. Become a liquidity provider and earn from
                  trading fees.
                </p>
                <div className='space-y-3 mb-8'>
                  <div className='flex justify-between text-sm'>
                    <span>Fee Revenue</span>
                    <span className='font-bold text-primary'>0.3%</span>
                  </div>
                  <div className='flex justify-between text-sm'>
                    <span>Risk Level</span>
                    <span className='text-blue-500'>Medium</span>
                  </div>
                </div>
                <Button
                  variant='outline'
                  onClick={() => router.push('/pools/create')}
                  className='w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors'
                >
                  Create Pool
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className='relative z-10 py-24 gradient-hero'>
        <div className='container mx-auto px-4 lg:px-16 text-center'>
          <div className='max-w-4xl mx-auto'>
            <h2 className='text-4xl lg:text-6xl font-black mb-6'>
              Ready to <span className='gradient-text'>Leverage Everything</span>?
            </h2>
            <p className='text-xl text-muted-foreground mb-12 max-w-2xl mx-auto'>
              Join thousands of traders who have already discovered the power of permissionless margin trading.
            </p>
            <div className='flex flex-col sm:flex-row gap-6 justify-center items-center'>
              <Button
                size='lg'
                onClick={() => router.push(isConnected ? '/margin' : '/pools')}
                className='gap-3 px-12 py-6 text-xl pink-pulse group gradient-primary border-0 text-white'
              >
                <Rocket className='size-6 group-hover:scale-110 transition-transform' />
                Get Started Now
                <ArrowRight className='size-6 group-hover:translate-x-1 transition-transform' />
              </Button>
              <Button
                variant='ghost'
                size='lg'
                onClick={() => window.open('https://docs.levera.finance', '_blank')}
                className='gap-3 px-12 py-6 text-xl'
              >
                Read Documentation
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
