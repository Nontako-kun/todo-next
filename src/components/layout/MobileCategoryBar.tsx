'use client';

import { useTodos } from '@/hooks/useTodos';
import { CATEGORY_COLOR_CLASSES, type CategoryColor } from '@/lib/constants';
import { clsx } from 'clsx';

export function MobileCategoryBar() {
  const { categories, todos, filter, setFilter } = useTodos();

  const getCount = (id: string) =>
    todos.filter((t) => t.categoryIds.includes(id) && t.status === 'active').length;

  const allActiveCount = todos.filter((t) => t.status === 'active').length;

  return (
    <div className="md:hidden flex gap-2 overflow-x-auto pb-0.5 no-scrollbar">
      <button
        onClick={() => setFilter({ categoryId: 'all' })}
        className={clsx(
          'flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
          filter.categoryId === 'all'
            ? 'bg-indigo-600 text-white border-indigo-600'
            : 'bg-white text-gray-600 border-gray-200'
        )}
      >
        すべて
        <span className={clsx(
          'tabular-nums text-[10px]',
          filter.categoryId === 'all' ? 'text-indigo-200' : 'text-gray-400'
        )}>
          {allActiveCount}
        </span>
      </button>
      {categories.map((cat) => {
        const cls = CATEGORY_COLOR_CLASSES[cat.color as CategoryColor] ?? CATEGORY_COLOR_CLASSES.gray;
        const isActive = filter.categoryId === cat.id;
        const count = getCount(cat.id);
        return (
          <button
            key={cat.id}
            onClick={() => setFilter({ categoryId: cat.id })}
            className={clsx(
              'flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all',
              isActive ? clsx(cls.bg, cls.text, cls.border) : 'bg-white text-gray-600 border-gray-200'
            )}
          >
            <span className={clsx('w-1.5 h-1.5 rounded-full', cls.dot)} />
            {cat.name}
            <span className={clsx('tabular-nums text-[10px]', isActive ? cls.text : 'text-gray-400')}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
