import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="bg-white px-6 py-24 text-center">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
          Find the right teammates.{' '}
          <span className="text-blue-600">Build winning hackathon projects.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-gray-600">
          Discover hackathons, form balanced teams, and let AI guide your project
          from idea to submission.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/signup">
            <Button size="lg">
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
        <div className="mt-14 flex items-center justify-center gap-12">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">1,200+</p>
            <p className="mt-1 text-sm text-gray-500">Teams Formed</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">400+</p>
            <p className="mt-1 text-sm text-gray-500">Projects Built</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">50+</p>
            <p className="mt-1 text-sm text-gray-500">Hackathons Listed</p>
          </div>
        </div>
      </div>
    </section>
  );
}
