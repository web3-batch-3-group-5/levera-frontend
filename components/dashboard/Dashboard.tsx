'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/shared/Button';
import { ArrowRight, TrendingUp, Coins, LineChart, BarChart3 } from 'lucide-react';
import { useLendingPoolFactory } from '@/hooks/useLendingPoolFactory';
import { usePositionFactory } from '@/hooks/usePositionFactory';
import { LoadingSkeleton } from '@/components/shared/LoadingSkeleton';
import { useAccount } from 'wagmi';

export function Dashboard() {
  const router = useRouter();
  const { pools, isLoading: isLoadingPools, poolAddresses } = useLendingPoolFactory();
  const { userPositions, isLoading: isLoadingPositions } = usePositionFactory();
  const { isConnected } = useAccount();

  // Calculate some statistics to show on dashboard
  const totalPools = pools.length;
  const activePools = pools.filter(pool => pool.isActive).length;
  const userPositionsCount = userPositions.length;

  // Quick stats
  const stats = [
    {
      label: 'Total Lending Pools',
      value: isLoadingPools ? '...' : totalPools,
      change: '+5 this week',
      icon: <Coins className='size-5 text-yellow-500' />,
      color: 'bg-yellow-50 dark:bg-yellow-950/30',
      onClick: () => router.push('/pools'),
    },
    {
      label: 'Active Pools',
      value: isLoadingPools ? '...' : activePools,
      change: '92% of total',
      icon: <BarChart3 className='size-5 text-blue-500' />,
      color: 'bg-blue-50 dark:bg-blue-950/30',
      onClick: () => router.push('/pools'),
    },
    {
      label: 'Your Open Positions',
      value: isLoadingPositions ? '...' : userPositionsCount,
      change: isConnected ? 'Manage positions' : 'Connect wallet to view',
      icon: <TrendingUp className='size-5 text-green-500' />,
      color: 'bg-green-50 dark:bg-green-950/30',
      onClick: () => router.push('/margin'),
    },
    {
      label: 'Avg. Interest Rate',
      value: '8.2%',
      change: '-0.5% from last week',
      icon: <LineChart className='size-5 text-purple-500' />,
      color: 'bg-purple-50 dark:bg-purple-950/30',
      onClick: () => router.push('/pools'),
    },
  ];

  return (
    <div className='space-y-8'>
      {/* Platform stats */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`${stat.color} border rounded-lg p-6 cursor-pointer hover:shadow-md transition-shadow`}
            onClick={stat.onClick}
          >
            <div className='flex justify-between items-start'>
              <div>
                <p className='text-sm text-muted-foreground'>{stat.label}</p>
                <p className='text-2xl font-bold mt-1'>{stat.value}</p>
                <p className='text-xs text-muted-foreground mt-1'>{stat.change}</p>
              </div>
              <div className='p-2 bg-white dark:bg-black/20 rounded-md'>{stat.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Featured Pools Section */}
      <div className='space-y-6'>
        <div className='flex justify-between items-center'>
          <div>
            <h2 className='text-2xl font-bold mb-2'>Featured Lending Pools</h2>
            <p className='text-sm text-muted-foreground'>Discover high-yield opportunities and start earning</p>
          </div>
          <Button
            variant='outline'
            className='gap-2 neon-border hover:bg-primary/10'
            onClick={() => router.push('/pools')}
          >
            View All Pools <ArrowRight className='size-4' />
          </Button>
        </div>

        {isLoadingPools ? (
          <LoadingSkeleton variant='card' count={3} />
        ) : pools.length > 0 ? (
          <div className='grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6'>
            {pools.slice(0, 3).map((pool, index) => (
              <div
                key={index}
                className='group glass-card rounded-2xl p-4 lg:p-6 space-y-4 cursor-pointer hover:scale-[1.02] transition-all duration-300 relative overflow-hidden'
                onClick={() => router.push(`/pools/${poolAddresses[index]}`)}
              >
                {/* Gradient accent bar */}
                <div className='absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/50'></div>

                <div className='flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3'>
                  <div className='flex-1 min-w-0'>
                    <h3 className='text-lg lg:text-xl font-bold text-gradient-primary mb-1 truncate'>
                      {pool.loanTokenSymbol}/{pool.collateralTokenSymbol}
                    </h3>
                    <p className='text-xs lg:text-sm text-muted-foreground'>Trading Pair</p>
                  </div>
                  <div className='flex-shrink-0'>
                    <span
                      className={`inline-block px-2 lg:px-3 py-1 text-xs font-semibold rounded-full border whitespace-nowrap ${
                        pool.positionType === 0
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800'
                          : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-800'
                      }`}
                    >
                      {pool.positionType === 0 ? 'LONG' : 'SHORT'}
                    </span>
                  </div>
                </div>

                <div className='grid grid-cols-2 gap-3 lg:gap-4'>
                  <div className='bg-muted/30 rounded-xl p-3 lg:p-4 text-center min-w-0'>
                    <p className='text-xs text-muted-foreground mb-2 truncate'>Interest Rate</p>
                    <p className='text-xl lg:text-2xl font-bold text-primary'>
                      {Number(pool.interestRate).toFixed(2)}%
                    </p>
                  </div>
                  <div className='bg-muted/30 rounded-xl p-3 lg:p-4 text-center min-w-0'>
                    <p className='text-xs text-muted-foreground mb-2 truncate'>Liquidation</p>
                    <p className='text-xl lg:text-2xl font-bold text-foreground'>
                      {Number(pool.liquidationThresholdPercentage).toFixed(0)}%
                    </p>
                  </div>
                </div>

                <div className='space-y-3'>
                  <div className='flex justify-between items-center text-sm'>
                    <span className='text-muted-foreground flex-shrink-0'>Pool Status</span>
                    <span
                      className={`font-medium text-right ${pool.isActive ? 'text-emerald-500' : 'text-orange-500'}`}
                    >
                      {pool.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>

                  <Button
                    className='w-full gradient-primary border-0 text-white group-hover:scale-105 transition-transform text-sm lg:text-base'
                    onClick={e => {
                      e.stopPropagation();
                      router.push(`/margin/${poolAddresses[index]}/trade`);
                    }}
                  >
                    <TrendingUp className='size-4 mr-2 flex-shrink-0' />
                    <span className='truncate'>Start Trading</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className='text-center py-16 glass-card rounded-2xl'>
            <div className='max-w-md mx-auto space-y-4'>
              <div className='feature-icon p-4 rounded-2xl mx-auto mb-6'>
                <Coins className='size-8 text-white' />
              </div>
              <h3 className='text-xl font-semibold'>No Pools Available</h3>
              <p className='text-muted-foreground'>
                Be the first to create a lending pool and start earning fees from traders.
              </p>
              <Button
                className='gradient-primary border-0 text-white mt-4'
                onClick={() => router.push('/pools/create')}
              >
                Create First Pool
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions Section */}
      <div className='bg-card rounded-lg border p-6'>
        <h2 className='text-xl font-semibold mb-4'>Quick Actions</h2>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
          <Button
            variant='outline'
            className='h-auto p-4 flex flex-col items-center text-center gap-2'
            onClick={() => router.push('/pools/create')}
          >
            <Coins className='size-6' />
            <div>
              <p className='font-medium'>Create Pool</p>
              <p className='text-xs text-muted-foreground'>Set up a new lending pool</p>
            </div>
          </Button>

          <Button
            variant='outline'
            className='h-auto p-4 flex flex-col items-center text-center gap-2'
            onClick={() => router.push('/pools')}
          >
            <BarChart3 className='size-6' />
            <div>
              <p className='font-medium'>Supply Assets</p>
              <p className='text-xs text-muted-foreground'>Earn interest on your assets</p>
            </div>
          </Button>

          <Button
            variant='outline'
            className='h-auto p-4 flex flex-col items-center text-center gap-2'
            onClick={() => router.push('/margin')}
          >
            <TrendingUp className='size-6' />
            <div>
              <p className='font-medium'>Open Position</p>
              <p className='text-xs text-muted-foreground'>Start margin trading</p>
            </div>
          </Button>

          <Button
            variant='outline'
            className='h-auto p-4 flex flex-col items-center text-center gap-2'
            onClick={() => router.push('/margin')}
          >
            <LineChart className='size-6' />
            <div>
              <p className='font-medium'>Manage Positions</p>
              <p className='text-xs text-muted-foreground'>View and adjust your positions</p>
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}
