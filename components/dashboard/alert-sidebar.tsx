import Link from 'next/link';
import { Bell, Flame } from 'lucide-react';
import { timeFromNow } from '@/lib/utils';
import type { Hackathon } from '@/types/hackathon';

interface AlertSidebarProps {
  registeredHackathons: Hackathon[];   // hackathons this user registered for
  hotHackathons: Hackathon[];          // trending hackathons from getHotHackathons()
}

export function AlertSidebar({ registeredHackathons, hotHackathons }: AlertSidebarProps) {
  return (
    <aside className="flex w-72 flex-col gap-6">
      {/* Alert section — registered hackathons with deadlines */}
      <div className="rounded-xl border border-gray-200 dark:border-brand-navy/30 bg-white dark:bg-brand-card p-4 transition-all duration-300">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
          <Bell size={16} className="text-yellow-500" />
          Alert
        </div>
        {registeredHackathons.length === 0 ? (
          <p className="mt-3 text-xs text-gray-400 dark:text-gray-500">
            No registered hackathons yet. Explore and hit &quot;Interested&quot;!
          </p>
        ) : (
          <ul className="mt-3 flex flex-col gap-3">
            {registeredHackathons.map((hackathon) => (
              <li key={hackathon.id}>
                <Link href={`/hackathons/${hackathon.id}`}>
                  <div className="rounded-lg bg-yellow-50/50 dark:bg-yellow-950/20 p-3 hover:bg-yellow-100/50 dark:hover:bg-yellow-950/30 transition-colors">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{hackathon.title}</p>
                    <p className="mt-0.5 text-xs text-yellow-700 dark:text-yellow-400">
                      Registration closes: {timeFromNow(hackathon.registration_deadline)}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Hot section — trending hackathons */}
      <div className="rounded-xl border border-gray-200 dark:border-brand-navy/30 bg-white dark:bg-brand-card p-4 transition-all duration-300">
        <div className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white">
          <Flame size={16} className="text-orange-500" />
          Hot
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {hotHackathons.map((hackathon) => (
            <li key={hackathon.id}>
              <Link href={`/hackathons/${hackathon.id}`}>
                <div className="flex items-center gap-2 rounded-lg p-2 hover:bg-gray-50 dark:hover:bg-brand-navy/20 transition-colors">
                  <Flame size={14} className="shrink-0 text-orange-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{hackathon.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {hackathon.participant_count.toLocaleString()} participants
                    </p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
