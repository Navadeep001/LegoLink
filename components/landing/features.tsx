import { Users, Search, Map, Bot } from 'lucide-react';

const FEATURES = [
  {
    icon: Users,
    title: 'AI Team Matching',
    description:
      'Finds teammates based on skills, experience, and role gaps — not just who you know.',
  },
  {
    icon: Search,
    title: 'Hackathon Discovery',
    description:
      'Browse upcoming hackathons across domains — AI, Web3, HealthTech, FinTech, and more.',
  },
  {
    icon: Map,
    title: 'AI Project Manager',
    description:
      'Creates a time-boxed roadmap and assigns tasks to each team member based on their skills.',
  },
  {
    icon: Bot,
    title: 'AI Mentor',
    description:
      'Generates architecture diagrams, starter boilerplates, and answers your 3am questions.',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-slate-50/50 dark:bg-brand-midnight/60 border-y border-gray-100 dark:border-brand-navy/25 px-6 py-20 transition-colors duration-300">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Everything your team needs to win</h2>
          <p className="mt-3 text-gray-600 dark:text-gray-350">
            From finding your team to submitting your project — all in one place.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-gray-200 dark:border-brand-navy/30 bg-white dark:bg-brand-card p-6 shadow-sm hover:shadow-md dark:hover:border-brand/40 transition-all duration-350 group">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-light dark:bg-brand-navy/30 text-brand dark:text-brand-light group-hover:scale-110 transition-transform duration-200">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
