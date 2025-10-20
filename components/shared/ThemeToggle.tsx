'use client';

import { useTheme } from '@/providers/ThemeProvider';
import { Button } from '@/components/shared/Button';
import { Moon, Sun, Computer } from 'lucide-react';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  const cycleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  const getThemeIcon = () => {
    if (!mounted) return <Computer className='size-4' />;

    switch (theme) {
      case 'dark':
        return <Moon className='size-4' />;
      case 'light':
        return <Sun className='size-4' />;
      case 'system':
      default:
        return <Computer className='size-4' />;
    }
  };

  const getThemeLabel = () => {
    if (!mounted) return 'Auto';

    switch (theme) {
      case 'dark':
        return 'Dark';
      case 'light':
        return 'Light';
      case 'system':
      default:
        return 'Auto';
    }
  };

  // Show loading state during hydration
  if (!mounted) {
    return (
      <Button
        variant='ghost'
        size='sm'
        className='gap-2 px-3 py-2 h-auto rounded-full border border-border/50 bg-background/60 backdrop-blur-sm opacity-50'
        disabled
      >
        <Computer className='size-4' />
        <span className='text-xs font-medium'>Auto</span>
      </Button>
    );
  }

  return (
    <Button
      variant='ghost'
      size='sm'
      onClick={cycleTheme}
      className='gap-2 px-3 py-2 h-auto rounded-full border border-border/50 hover:border-border bg-background/60 backdrop-blur-sm hover:bg-primary/10 transition-all duration-200'
      aria-label={`Switch to ${theme === 'light' ? 'dark' : theme === 'dark' ? 'system' : 'light'} theme`}
    >
      {getThemeIcon()}
      <span className='text-xs font-medium'>{getThemeLabel()}</span>
    </Button>
  );
}
