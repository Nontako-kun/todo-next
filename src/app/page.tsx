'use client';

import { useState, useEffect, useCallback } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { FilterBar } from '@/components/filters/FilterBar';
import { Sidebar } from '@/components/layout/Sidebar';
import { StatsBar } from '@/components/stats/StatsBar';
import { CategoryManager } from '@/components/categories/CategoryManager';
import { TodoList } from '@/components/todo/TodoList';
import { TodoModal } from '@/components/todo/TodoModal';
import { Button } from '@/components/ui/Button';
import { TitleUpdater } from '@/components/layout/TitleUpdater';
import { MobileCategoryBar } from '@/components/layout/MobileCategoryBar';

export default function Home() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const { isHydrated } = useTodos();

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;
    if (e.key === 'n' || e.key === 'N') {
      e.preventDefault();
      setShowAddModal(true);
    }
  }, []);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="min-h-screen bg-gray-50">
      <TitleUpdater />
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h1 className="text-base font-semibold text-gray-900">TODOネクスト</h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCategoryManager(true)}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors hidden sm:flex"
              aria-label="カテゴリ管理"
              title="カテゴリ管理"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a2 2 0 012-2z" />
              </svg>
            </button>
            <Button variant="primary" size="sm" onClick={() => setShowAddModal(true)}>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span className="hidden sm:inline">タスクを追加</span>
              <span className="sm:hidden">追加</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {/* Stats */}
        <div className="mb-5">
          <StatsBar />
        </div>

        <MobileCategoryBar />

        <div className="flex gap-5">
          <Sidebar />

          <div className="flex-1 min-w-0 space-y-3">
            <FilterBar />
            {isHydrated && (
              <p className="text-xs text-gray-400 px-1">
                <kbd className="px-1 py-0.5 bg-gray-100 rounded text-gray-500 font-mono">N</kbd>{' '}
                キーで新規追加
              </p>
            )}
            <TodoList onAddTodo={() => setShowAddModal(true)} />
          </div>
        </div>
      </main>

      <TodoModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
      <CategoryManager isOpen={showCategoryManager} onClose={() => setShowCategoryManager(false)} />
    </div>
  );
}
