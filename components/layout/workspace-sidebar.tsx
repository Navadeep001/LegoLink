'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  MessageSquare,
  Bot,
  CheckSquare,
  Map,
  Code2,
  Settings,
} from 'lucide-react';
import type { WorkspaceTab } from '@/hooks/useWorkspace';

interface SidebarItem {
  key: WorkspaceTab;
  label: string;
  icon: ReactNode;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { key: 'overview', label: 'Overview', icon: <LayoutDashboard size={18} /> },
  { key: 'chat', label: 'Team Chat', icon: <MessageSquare size={18} /> },
  { key: 'ai-mentor', label: 'AI Mentor', icon: <Bot size={18} /> },
  { key: 'tasks', label: 'Tasks', icon: <CheckSquare size={18} /> },
  { key: 'roadmap', label: 'Roadmap', icon: <Map size={18} /> },
  { key: 'boilerplate', label: 'Boilerplate', icon: <Code2 size={18} /> },
];

interface WorkspaceSidebarProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  teamName: string;
  teamId: string;
}

export function WorkspaceSidebar({ activeTab, onTabChange, teamName, teamId }: WorkspaceSidebarProps) {
  return (
    <aside className="flex w-56 flex-col border-r border-gray-200 bg-white">
      {/* Team name header */}
      <div className="border-b border-gray-200 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Workspace</p>
        <p className="mt-1 truncate text-sm font-semibold text-gray-900">{teamName}</p>
      </div>

      {/* Nav items */}
      <nav className="flex-1 p-3">
        <ul className="flex flex-col gap-1">
          {SIDEBAR_ITEMS.map((item) => (
            <li key={item.key}>
              <button
                onClick={() => onTabChange(item.key)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  activeTab === item.key
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                )}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Settings at the bottom — links to team settings page */}
      <div className="border-t border-gray-200 p-3">
        <a
          href={`/teams/${teamId}/settings`}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100"
        >
          <Settings size={18} />
          Settings
        </a>
      </div>
    </aside>
  );
}
