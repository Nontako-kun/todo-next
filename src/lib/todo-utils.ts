import type { FilterState, Priority, Todo } from '@/types/todo';

const PRIORITY_WEIGHT: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

export function applyFilters(todos: Todo[], filter: FilterState): Todo[] {
  let result = todos;

  if (filter.status !== 'all') {
    result = result.filter((t) => t.status === filter.status);
  }

  if (filter.priority !== 'all') {
    result = result.filter((t) => t.priority === filter.priority);
  }

  if (filter.categoryId !== 'all') {
    result = result.filter((t) => t.categoryIds.includes(filter.categoryId));
  }

  if (filter.search.trim()) {
    const q = filter.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
    );
  }

  result = [...result].sort((a, b) => {
    // Active items always before completed (unless filtering by status)
    if (filter.status === 'all') {
      if (a.status !== b.status) {
        return a.status === 'active' ? -1 : 1;
      }
    }
    let cmp = 0;
    if (filter.sortBy === 'priority') {
      cmp = PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority];
    } else if (filter.sortBy === 'dueDate') {
      if (!a.dueDate && !b.dueDate) cmp = 0;
      else if (!a.dueDate) cmp = 1;
      else if (!b.dueDate) cmp = -1;
      else cmp = a.dueDate.localeCompare(b.dueDate);
    } else if (filter.sortBy === 'title') {
      cmp = a.title.localeCompare(b.title, 'ja');
    } else {
      cmp = a.createdAt.localeCompare(b.createdAt);
    }
    return filter.sortOrder === 'asc' ? cmp : -cmp;
  });

  return result;
}

export function isOverdue(todo: Todo): boolean {
  if (!todo.dueDate || todo.status === 'completed') return false;
  const today = new Date().toISOString().slice(0, 10);
  return todo.dueDate < today;
}

export function isDueToday(todo: Todo): boolean {
  if (!todo.dueDate || todo.status === 'completed') return false;
  const today = new Date().toISOString().slice(0, 10);
  return todo.dueDate === today;
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getStats(todos: Todo[]) {
  const total = todos.length;
  const completed = todos.filter((t) => t.status === 'completed').length;
  const active = total - completed;
  const overdue = todos.filter(isOverdue).length;
  const high = todos.filter((t) => t.priority === 'high' && t.status === 'active').length;
  return { total, completed, active, overdue, high };
}
