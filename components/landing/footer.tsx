import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="about" className="border-t border-gray-200 dark:border-brand-navy/30 bg-white dark:bg-brand-midnight px-6 py-12 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="/" className="text-lg font-bold text-gray-900 dark:text-white transition-colors">
          Lego<span className="text-brand">Link</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-gray-650 dark:text-gray-400">
          <Link href="/#about" className="hover:text-gray-950 dark:hover:text-white transition-colors">About</Link>
          <Link href="/privacy" className="hover:text-gray-955 dark:hover:text-white transition-colors">Privacy</Link>
          <Link href="/contact" className="hover:text-gray-955 dark:hover:text-white transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4 text-gray-500 dark:text-gray-400">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-gray-400 dark:text-gray-500">
        © {new Date().getFullYear()} LegoLink. Built for WOW Hackathon @ GITAM University.
      </p>
    </footer>
  );
}
