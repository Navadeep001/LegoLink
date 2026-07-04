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
    <section id="features" className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Everything your team needs to win</h2>
          <p className="mt-3 text-gray-600">
            From finding your team to submitting your project — all in one place.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-gray-200 bg-white p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon size={22} />
              </div>
              <h3 className="mt-4 text-base font-semibold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm text-gray-600">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
