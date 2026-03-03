'use client';

import { memo, useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { CATEGORY_COLOR_CLASSES, PRIORITY_CONFIG, type CategoryColor } from '@/lib/constants';
import { formatDate, isDueToday, isOverdue } from '@/lib/todo-utils';
import type { Todo } from '@/types/todo';
import { Badge } from '@/components/ui/Badge';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { clsx } from 'clsx';

interface TodoItemProps {
  todo: Todo;
  onEdit: (todo: Todo) => void;
}

export const TodoItem = memo(function TodoItem({ todo, onEdit }: TodoItemProps) {
  const { toggleTodo, deleteTodo, categories } = useTodos();
  const [showConfirm, setShowConfirm] = useState(false);

  const overdue = isOverdue(todo);
  const dueToday = isDueToday(todo);
  const isCompleted = todo.status === 'completed';
  const priorityCfg = PRIORITY_CONFIG[todo.priority];
  const todoCats = categories.filter((c) => todo.categoryIds.includes(c.id));

  return (
    <>
      <div
        className={clsx(
          'group flex items-start gap-3 p-4 bg-white rounded-xl border transition-all duration-150',
          'hover:shadow-sm',
          isCompleted ? 'opacity-60 border-gray-100' : 'border-gray-200',
          overdue && !isCompleted && 'border-l-4 border-l-red-400'
        )}
      >
        {/* Checkbox */}
        <button
          onClick={() => toggleTodo(todo.id)}
          className={clsx(
            'flex-shrink-0 mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center',
            'transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500',
            isCompleted
              ? 'bg-indigo-500 border-indigo-500'
              : 'border-gray-300 hover:border-indigo-400'
          )}
          aria-label={isCompleted ? '未完了にする' : '完了にする'}
        >
          {isCompleted && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p
              className={clsx(
                'text-sm font-medium leading-snug break-words',
                isCompleted ? 'line-through text-gray-400' : 'text-gray-900'
              )}
            >
              {todo.title}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => onEdit(todo)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                aria-label="編集"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => setShowConfirm(true)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                aria-label="削除"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>

          {todo.description && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-2">{todo.description}</p>
          )}

          {/* Meta row */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <Badge className={priorityCfg.color}>{priorityCfg.label}</Badge>

            {todoCats.map((cat) => {
              const cls = CATEGORY_COLOR_CLASSES[cat.color as CategoryColor] ?? CATEGORY_COLOR_CLASSES.gray;
              return (
                <Badge key={cat.id} className={clsx(cls.bg, cls.text, cls.border)}>
                  {cat.name}
                </Badge>
              );
            })}

            {todo.dueDate && (
              <span
                className={clsx(
                  'text-xs flex items-center gap-1',
                  overdue && !isCompleted
                    ? 'text-red-600 font-medium'
                    : dueToday && !isCompleted
                    ? 'text-orange-600 font-medium'
                    : 'text-gray-400'
                )}
              >
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {overdue && !isCompleted ? '期限切れ: ' : dueToday && !isCompleted ? '今日: ' : ''}
                {formatDate(todo.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => deleteTodo(todo.id)}
        title="タスクを削除"
        message={`「${todo.title}」を削除しますか？この操作は元に戻せません。`}
      />
    </>
  );
});
