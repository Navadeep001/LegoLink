'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Bell, Search, Sun, Moon } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { useNotifications } from '@/hooks/useNotifications';
import { signOut } from '@/lib/auth';

export function AppNavbar() {
  const { user } = useAuth();
  const router = useRouter();
  const { totalPending } = useNotifications(user?.id);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  async function handleSignOut() {
    await signOut();
    router.push('/');
  }

  const displayName = user?.user_metadata?.full_name || user?.email || 'User';

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 dark:border-brand-navy/30 bg-white/80 dark:bg-brand-midnight/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/dashboard" className="text-xl font-bold text-gray-900 dark:text-white transition-colors">
          Lego<span className="text-brand">Link</span>
        </Link>

        {/* Search bar */}
        <div className="relative mx-8 hidden max-w-sm flex-1 md:flex">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
          />
          <input
            type="search"
            placeholder="Search hackathons, teams, skills..."
            className="w-full rounded-lg border border-gray-300 dark:border-brand-navy/50 bg-gray-50 dark:bg-brand-midnight py-2 pl-9 pr-4 text-sm text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand"
          />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-brand-card transition-all duration-200"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Notifications bell with live count badge */}
          <Link
            href="/notifications"
            className="relative rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-brand-card transition-colors"
            aria-label={`Notifications${totalPending > 0 ? ` (${totalPending} pending)` : ''}`}
          >
            <Bell size={20} />
            {totalPending > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                {totalPending > 9 ? '9+' : totalPending}
              </span>
            )}
          </Link>

          {/* Avatar — click to sign out */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2"
            aria-label="Sign out"
          >
            <Avatar
              name={displayName}
              src={user?.user_metadata?.avatar_url}
              size="sm"
            />
            <span className="hidden text-sm font-medium text-gray-700 dark:text-gray-350 md:block hover:text-gray-900 dark:hover:text-white transition-colors">
              {displayName}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
