'use client';

import { useEffect } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { getStats } from '@/lib/todo-utils';

export function TitleUpdater() {
  const { todos } = useTodos();
  const { active } = getStats(todos);

  useEffect(() => {
    document.title = active > 0 ? `(${active}) TODOネクスト` : 'TODOネクスト';
  }, [active]);

  return null;
}
