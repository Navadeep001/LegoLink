import Link from 'next/link';
import { Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer id="about" className="border-t border-gray-200 bg-white px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="/" className="text-lg font-bold text-gray-900">
          Lego<span className="text-blue-600">Link</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm text-gray-600">
          <Link href="/#about" className="hover:text-gray-900">About</Link>
          <Link href="/privacy" className="hover:text-gray-900">Privacy</Link>
          <Link href="/contact" className="hover:text-gray-900">Contact</Link>
        </nav>

        <div className="flex items-center gap-4 text-gray-500">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hover:text-gray-900"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hover:text-gray-900"
          >
            <Linkedin size={20} />
          </a>
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} LegoLink. Built for WOW Hackathon @ GITAM University.
      </p>
    </footer>
  );
}
