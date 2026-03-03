'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { getStats } from '@/lib/todo-utils';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { clsx } from 'clsx';

export function StatsBar() {
  const { todos, clearCompleted } = useTodos();
  const stats = getStats(todos);
  const [showConfirm, setShowConfirm] = useState(false);

  const completionRate = stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  const items = [
    { label: '合計',     value: stats.total,     color: 'text-gray-700' },
    { label: '未完了',   value: stats.active,    color: 'text-indigo-600' },
    { label: '完了済',   value: stats.completed,  color: 'text-green-600' },
    { label: '期限切れ', value: stats.overdue,   color: stats.overdue > 0 ? 'text-red-600' : 'text-gray-400' },
    { label: '高優先度', value: stats.high,      color: stats.high > 0 ? 'text-orange-600' : 'text-gray-400' },
  ];

  return (
    <>
      <div className="space-y-3">
        {/* Stats row */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6">
          {items.map((item) => (
            <div key={item.label} className="flex items-baseline gap-1.5">
              <span className={clsx('text-lg font-bold tabular-nums', item.color)}>
                {item.value}
              </span>
              <span className="text-xs text-gray-500">{item.label}</span>
            </div>
          ))}

          {stats.completed > 0 && (
            <button
              onClick={() => setShowConfirm(true)}
              className="ml-auto text-xs text-gray-400 hover:text-red-500 transition-colors whitespace-nowrap"
            >
              完了済みを削除 ({stats.completed})
            </button>
          )}
        </div>

        {/* Progress bar */}
        {stats.total > 0 && (
          <div className="flex items-center gap-3">
            <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <span className="text-xs tabular-nums text-gray-400 w-8 text-right">
              {completionRate}%
            </span>
          </div>
        )}
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={clearCompleted}
        title="完了済みタスクを削除"
        message={`完了済みの ${stats.completed} 件のタスクをすべて削除しますか？この操作は元に戻せません。`}
      />
    </>
  );
}
