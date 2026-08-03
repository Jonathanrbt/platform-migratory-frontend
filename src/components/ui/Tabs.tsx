import React from 'react';
import { cn } from '../../utils/cn';

interface TabItem {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div className={cn('border-b border-border', className)}>
      <nav className="-mb-px flex space-x-8" aria-label="Tabs">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={cn(
                isActive
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:border-border hover:text-foreground',
                'group inline-flex items-center border-b-2 py-4 px-1 text-sm font-medium transition-colors duration-150'
              )}
              aria-current={isActive ? 'page' : undefined}
            >
              {tab.icon && (
                <span className={cn('mr-2', isActive ? 'text-primary' : 'text-muted group-hover:text-foreground')}>
                  {tab.icon}
                </span>
              )}
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
