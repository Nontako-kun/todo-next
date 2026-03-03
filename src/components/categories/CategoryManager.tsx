'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { CATEGORY_COLOR_CLASSES, CATEGORY_COLORS, type CategoryColor } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { clsx } from 'clsx';

interface CategoryManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CategoryManager({ isOpen, onClose }: CategoryManagerProps) {
  const { categories, addCategory, deleteCategory } = useTodos();
  const [name, setName] = useState('');
  const [color, setColor] = useState<CategoryColor>('blue');
  const [error, setError] = useState('');

  const handleAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) { setError('カテゴリ名を入力してください'); return; }
    if (categories.some((c) => c.name === trimmed)) { setError('同じ名前のカテゴリが既に存在します'); return; }
    addCategory({ name: trimmed, color });
    setName('');
    setColor('blue');
    setError('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="カテゴリ管理" maxWidth="max-w-md">
      <div className="space-y-4">
        <div className="space-y-3">
          {categories.map((cat) => {
            const cls = CATEGORY_COLOR_CLASSES[cat.color as CategoryColor] ?? CATEGORY_COLOR_CLASSES.gray;
            return (
              <div key={cat.id} className="flex items-center justify-between group">
                <div className="flex items-center gap-2">
                  <span className={clsx('w-3 h-3 rounded-full', cls.dot)} />
                  <span className="text-sm text-gray-700">{cat.name}</span>
                </div>
                <button
                  onClick={() => deleteCategory(cat.id)}
                  className="p-1 rounded text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors opacity-0 group-hover:opacity-100"
                  aria-label={`${cat.name}を削除`}
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-3">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">カテゴリを追加</p>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="カテゴリ名"
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {error && <p className="text-xs text-red-500">{error}</p>}

          <div className="flex flex-wrap gap-2">
            {CATEGORY_COLORS.map((c) => {
              const cls = CATEGORY_COLOR_CLASSES[c];
              return (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={clsx(
                    'w-6 h-6 rounded-full transition-transform',
                    cls.dot,
                    color === c ? 'ring-2 ring-offset-1 ring-gray-400 scale-110' : 'hover:scale-110'
                  )}
                  aria-label={c}
                />
              );
            })}
          </div>

          <Button variant="primary" onClick={handleAdd} className="w-full">
            追加
          </Button>
        </div>
      </div>
    </Modal>
  );
}
