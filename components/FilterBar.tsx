'use client';

import { Filter } from '@/app/page';

interface FilterBarProps {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Done' },
  ];

  return (
    <div className="flex items-center justify-between mb-4 px-1">
      <div className="flex gap-1 bg-white/10 rounded-xl p-1">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
              filter === value
                ? 'bg-violet-500 text-white shadow-md shadow-violet-500/30'
                : 'text-purple-300 hover:text-white'
            }`}
          >
            {label}
            {value === 'active' && activeCount > 0 && (
              <span className="ml-1.5 bg-white/20 text-white text-xs px-1.5 py-0.5 rounded-full">
                {activeCount}
              </span>
            )}
            {value === 'completed' && completedCount > 0 && (
              <span className="ml-1.5 bg-white/20 text-white text-xs px-1.5 py-0.5 rounded-full">
                {completedCount}
              </span>
            )}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-xs text-purple-400 hover:text-red-400 transition-colors duration-200 font-medium"
        >
          Clear done
        </button>
      )}
    </div>
  );
}
