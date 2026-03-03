'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { CATEGORY_COLOR_CLASSES, type CategoryColor } from '@/lib/constants';
import { CategoryManager } from '@/components/categories/CategoryManager';
import { clsx } from 'clsx';

export function Sidebar() {
  const { categories, todos, filter, setFilter } = useTodos();
  const [showManager, setShowManager] = useState(false);

  const getCategoryCount = (id: string) =>
    todos.filter((t) => t.categoryIds.includes(id) && t.status === 'active').length;

  return (
    <>
      <aside className="w-56 flex-shrink-0 hidden md:flex flex-col gap-2">
        <div className="bg-white rounded-xl border border-gray-200 p-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">
            カテゴリ
          </p>

          <button
            onClick={() => setFilter({ categoryId: 'all' })}
            className={clsx(
              'w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-sm transition-colors',
              filter.categoryId === 'all'
                ? 'bg-indigo-50 text-indigo-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            )}
          >
            <span>すべて</span>
            <span className="text-xs tabular-nums text-gray-400">
              {todos.filter((t) => t.status === 'active').length}
            </span>
          </button>

          {categories.map((cat) => {
            const cls = CATEGORY_COLOR_CLASSES[cat.color as CategoryColor] ?? CATEGORY_COLOR_CLASSES.gray;
            const count = getCategoryCount(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => setFilter({ categoryId: cat.id })}
                className={clsx(
                  'w-full flex items-center justify-between px-2 py-1.5 rounded-lg text-sm transition-colors',
                  filter.categoryId === cat.id
                    ? clsx(cls.bg, cls.text, 'font-medium')
                    : 'text-gray-600 hover:bg-gray-50'
                )}
              >
                <span className="flex items-center gap-2">
                  <span className={clsx('w-2 h-2 rounded-full', cls.dot)} />
                  {cat.name}
                </span>
                <span className="text-xs tabular-nums text-gray-400">{count}</span>
              </button>
            );
          })}

          <button
            onClick={() => setShowManager(true)}
            className="mt-1 w-full flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            カテゴリを管理
          </button>
        </div>

        {/* Status filters */}
        <div className="bg-white rounded-xl border border-gray-200 p-3">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-1 mb-2">
            状態
          </p>
          {[
            { value: 'all', label: 'すべて' },
            { value: 'active', label: '未完了' },
            { value: 'completed', label: '完了済み' },
          ].map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilter({ status: value as 'all' | 'active' | 'completed' })}
              className={clsx(
                'w-full text-left px-2 py-1.5 rounded-lg text-sm transition-colors',
                filter.status === value
                  ? 'bg-indigo-50 text-indigo-700 font-medium'
                  : 'text-gray-600 hover:bg-gray-50'
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </aside>

      <CategoryManager isOpen={showManager} onClose={() => setShowManager(false)} />
    </>
  );
}
