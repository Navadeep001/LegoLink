const TESTIMONIALS = [
  {
    quote:
      'LegoLink matched me with a backend dev and a UI designer in under 5 minutes. We went on to win second place at SIH.',
    name: 'Ananya Sharma',
    role: 'Frontend Developer, VIT Vellore',
  },
  {
    quote:
      'The AI Mentor generated our entire project architecture and the boilerplate at 2am when we were completely stuck.',
    name: 'Rahul Menon',
    role: 'Full Stack Dev, NIT Trichy',
  },
  {
    quote:
      'I had never been to a hackathon before. The roadmap feature told us exactly what to do hour by hour — we actually finished on time.',
    name: 'Priya Nair',
    role: 'AI/ML Engineer, BITS Pilani',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-50 px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">What students say</h2>
          <p className="mt-3 text-gray-600">Real teams. Real wins.</p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map(({ quote, name, role }) => (
            <div
              key={name}
              className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-6"
            >
              <p className="text-sm leading-relaxed text-gray-700">&quot;{quote}&quot;</p>
              <div className="mt-auto">
                <p className="text-sm font-semibold text-gray-900">{name}</p>
                <p className="text-xs text-gray-500">{role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
