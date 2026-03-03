'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { INITIAL_FILTER_STATE } from '@/lib/constants';
import type { FilterState, Todo } from '@/types/todo';
import { EmptyState } from '@/components/ui/EmptyState';
import { TodoItem } from './TodoItem';
import { TodoModal } from './TodoModal';

function isNonDefaultFilter(filter: FilterState): boolean {
  return (
    filter.search !== INITIAL_FILTER_STATE.search ||
    filter.priority !== INITIAL_FILTER_STATE.priority ||
    filter.status !== INITIAL_FILTER_STATE.status ||
    filter.categoryId !== INITIAL_FILTER_STATE.categoryId
  );
}

interface TodoListProps {
  onAddTodo: () => void;
}

export function TodoList({ onAddTodo }: TodoListProps) {
  const { filteredTodos, isHydrated, filter, resetFilter } = useTodos();
  const [editTodo, setEditTodo] = useState<Todo | undefined>(undefined);
  const hasFilter = isNonDefaultFilter(filter);

  if (!isHydrated) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 bg-gray-100 rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    return (
      <EmptyState
        hasFilter={hasFilter}
        onAddTodo={onAddTodo}
        onResetFilter={resetFilter}
      />
    );
  }

  const firstCompletedIndex = filter.status === 'all'
    ? filteredTodos.findIndex((t) => t.status === 'completed')
    : -1;

  return (
    <>
      <div className="space-y-2">
        {filteredTodos.map((todo, idx) => (
          <div key={todo.id}>
            {idx === firstCompletedIndex && (
              <div className="flex items-center gap-2 py-1 pb-2">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="text-xs text-gray-400 whitespace-nowrap">完了済み</span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>
            )}
            <TodoItem todo={todo} onEdit={(t) => setEditTodo(t)} />
          </div>
        ))}
      </div>

      <TodoModal
        isOpen={!!editTodo}
        onClose={() => setEditTodo(undefined)}
        editTodo={editTodo}
      />
    </>
  );
}
