'use client';

import { useCallback, useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { INITIAL_FILTER_STATE } from '@/lib/constants';
import type { FilterState } from '@/types/todo';
import { clsx } from 'clsx';

function isNonDefaultFilter(filter: FilterState): boolean {
  return (
    filter.search !== INITIAL_FILTER_STATE.search ||
    filter.priority !== INITIAL_FILTER_STATE.priority ||
    filter.status !== INITIAL_FILTER_STATE.status ||
    filter.categoryId !== INITIAL_FILTER_STATE.categoryId ||
    filter.sortBy !== INITIAL_FILTER_STATE.sortBy ||
    filter.sortOrder !== INITIAL_FILTER_STATE.sortOrder
  );
}

export function FilterBar() {
  const { filter, setFilter, resetFilter, categories } = useTodos();
  const [search, setSearch] = useState(filter.search);
  const hasActiveFilter = isNonDefaultFilter(filter);

  const handleSearchChange = useCallback(
    (value: string) => {
      setSearch(value);
      setFilter({ search: value });
    },
    [setFilter]
  );

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-3 space-y-2">
      {/* Search */}
      <div className="relative">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
          fill="none" viewBox="0 0 24 24" stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && handleSearchChange('')}
          placeholder="タスクを検索…"
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        {search && (
          <button
            onClick={() => handleSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Filters row */}
      <div className="flex flex-wrap gap-2 items-center">
        <SelectFilter
          value={filter.status}
          onChange={(v) => setFilter({ status: v as FilterState['status'] })}
          options={[
            { value: 'all', label: 'すべて' },
            { value: 'active', label: '未完了' },
            { value: 'completed', label: '完了済み' },
          ]}
          label="状態"
        />
        <SelectFilter
          value={filter.priority}
          onChange={(v) => setFilter({ priority: v as FilterState['priority'] })}
          options={[
            { value: 'all', label: '全優先度' },
            { value: 'high', label: '高' },
            { value: 'medium', label: '中' },
            { value: 'low', label: '低' },
          ]}
          label="優先度"
        />
        <SelectFilter
          value={filter.categoryId}
          onChange={(v) => setFilter({ categoryId: v })}
          options={[
            { value: 'all', label: '全カテゴリ' },
            ...categories.map((c) => ({ value: c.id, label: c.name })),
          ]}
          label="カテゴリ"
        />

        <div className="flex items-center gap-1 ml-auto">
          <SelectFilter
            value={filter.sortBy}
            onChange={(v) => setFilter({ sortBy: v as FilterState['sortBy'] })}
            options={[
              { value: 'createdAt', label: '作成日' },
              { value: 'dueDate',   label: '期限日' },
              { value: 'priority',  label: '優先度' },
              { value: 'title',     label: 'タイトル' },
            ]}
            label="並べ替え"
          />
          <button
            onClick={() =>
              setFilter({ sortOrder: filter.sortOrder === 'asc' ? 'desc' : 'asc' })
            }
            className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
            aria-label={filter.sortOrder === 'asc' ? '降順にする' : '昇順にする'}
          >
            {filter.sortOrder === 'asc' ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9M3 12h5m0 0v8m0-8l3-3m-3 3l-3-3" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9M3 12h5m8-8v8m0 0l-3-3m3 3l3-3" />
              </svg>
            )}
          </button>
        </div>

        {hasActiveFilter && (
          <button
            onClick={resetFilter}
            className="text-xs text-indigo-600 hover:text-indigo-700 font-medium whitespace-nowrap"
          >
            リセット
          </button>
        )}
      </div>
    </div>
  );
}

function SelectFilter({
  value,
  onChange,
  options,
  label,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  label: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      aria-label={label}
      className={clsx(
        'text-xs px-2.5 py-1.5 rounded-lg border transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-400',
        value !== 'all' && value !== 'createdAt' && value !== 'desc'
          ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
          : 'border-gray-200 bg-white text-gray-600'
      )}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>{o.label}</option>
      ))}
    </select>
  );
}
