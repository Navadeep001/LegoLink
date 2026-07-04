import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white dark:bg-brand-midnight px-6 py-28 text-center transition-colors duration-300">
      {/* Background glow decoration */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand/10 dark:bg-brand/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="relative mx-auto max-w-3xl z-10">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.15]">
          Find the right teammates.{' '}
          <span className="bg-gradient-to-r from-brand to-brand-medium bg-clip-text text-transparent dark:from-brand-light dark:to-brand">
            Build winning hackathon projects.
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600 dark:text-gray-300">
          Discover hackathons, form balanced teams, and let AI guide your project
          from idea to submission.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/signup">
            <Button size="lg" className="shadow-lg shadow-brand/10 hover:shadow-brand/25 transition-all">
              Get Started <ArrowRight size={18} />
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" size="lg">
              Explore Hackathons
            </Button>
          </Link>
        </div>

        {/* Social proof numbers */}
        <div className="mt-20 border-t border-gray-100 dark:border-brand-navy/30 pt-12 flex items-center justify-center gap-8 sm:gap-16">
          <div className="text-center">
            <p className="text-3xl font-extrabold text-brand dark:text-brand-light sm:text-4xl">1,200+</p>
            <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">Teams Formed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-extrabold text-brand dark:text-brand-light sm:text-4xl">400+</p>
            <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">Projects Built</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-extrabold text-brand dark:text-brand-light sm:text-4xl">50+</p>
            <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400">Hackathons Listed</p>
          </div>
        </div>
      </div>
    </section>
  );
}
