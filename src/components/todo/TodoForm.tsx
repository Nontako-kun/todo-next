'use client';

import { useState } from 'react';
import { useTodos } from '@/hooks/useTodos';
import { PRIORITY_CONFIG } from '@/lib/constants';
import type { Priority, Todo } from '@/types/todo';
import { Button } from '@/components/ui/Button';
import { clsx } from 'clsx';

interface TodoFormProps {
  initial?: Todo;
  onSubmit: () => void;
  onCancel: () => void;
}

export function TodoForm({ initial, onSubmit, onCancel }: TodoFormProps) {
  const { addTodo, updateTodo, categories } = useTodos();
  const isEdit = !!initial;

  const [title, setTitle] = useState(initial?.title ?? '');
  const [description, setDescription] = useState(initial?.description ?? '');
  const [priority, setPriority] = useState<Priority>(initial?.priority ?? 'medium');
  const [dueDate, setDueDate] = useState(initial?.dueDate ?? '');
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>(initial?.categoryIds ?? []);
  const [errors, setErrors] = useState<{ title?: string; dueDate?: string }>({});

  const validate = () => {
    const errs: typeof errors = {};
    if (!title.trim()) errs.title = 'タイトルを入力してください';
    if (title.trim().length > 120) errs.title = 'タイトルは120文字以内で入力してください';
    if (dueDate && !isEdit) {
      const today = new Date().toISOString().slice(0, 10);
      if (dueDate < today) errs.dueDate = '期限日は今日以降を指定してください';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const data = {
      title: title.trim(),
      description: description.trim(),
      priority,
      status: initial?.status ?? ('active' as const),
      categoryIds: selectedCategoryIds,
      dueDate: dueDate || null,
    };

    if (isEdit) {
      updateTodo(initial.id, data);
    } else {
      addTodo(data);
    }
    onSubmit();
  };

  const toggleCategory = (id: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          タイトル <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: undefined })); }}
          placeholder="タスクのタイトル"
          maxLength={120}
          autoFocus
          className={clsx(
            'w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500',
            errors.title ? 'border-red-300' : 'border-gray-300'
          )}
        />
        {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">説明</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="詳細を入力（任意）"
          rows={3}
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
        />
      </div>

      {/* Priority */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">優先度</label>
        <div className="flex gap-2">
          {(Object.entries(PRIORITY_CONFIG) as [Priority, typeof PRIORITY_CONFIG[Priority]][]).map(([p, cfg]) => (
            <button
              key={p}
              type="button"
              onClick={() => setPriority(p)}
              className={clsx(
                'flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all',
                priority === p
                  ? clsx(cfg.color, 'ring-2 ring-offset-1 ring-current')
                  : 'border-gray-200 text-gray-500 hover:bg-gray-50'
              )}
            >
              {cfg.label}
            </button>
          ))}
        </div>
      </div>

      {/* Due Date */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">期限日</label>
        <div className="flex gap-2 mb-1.5">
          {['今日', '明日', '来週'].map((label, i) => {
            const d = new Date();
            d.setDate(d.getDate() + (i === 0 ? 0 : i === 1 ? 1 : 7));
            const val = d.toISOString().slice(0, 10);
            return (
              <button
                key={label}
                type="button"
                onClick={() => { setDueDate(val); setErrors((p) => ({ ...p, dueDate: undefined })); }}
                className={clsx(
                  'px-2.5 py-1 text-xs rounded-full border transition-all',
                  dueDate === val
                    ? 'border-indigo-300 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 text-gray-500 hover:bg-gray-50'
                )}
              >
                {label}
              </button>
            );
          })}
          {dueDate && (
            <button
              type="button"
              onClick={() => setDueDate('')}
              className="ml-auto text-xs text-gray-400 hover:text-gray-600"
            >
              クリア
            </button>
          )}
        </div>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => { setDueDate(e.target.value); setErrors((p) => ({ ...p, dueDate: undefined })); }}
          className={clsx(
            'w-full px-3 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500',
            errors.dueDate ? 'border-red-300' : 'border-gray-300'
          )}
        />
        {errors.dueDate && <p className="mt-1 text-xs text-red-500">{errors.dueDate}</p>}
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">カテゴリ</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className={clsx(
                  'px-3 py-1 rounded-full text-xs font-medium border transition-all',
                  selectedCategoryIds.includes(cat.id)
                    ? 'bg-indigo-100 text-indigo-700 border-indigo-300 ring-1 ring-indigo-400'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                )}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          キャンセル
        </Button>
        <Button type="submit" variant="primary">
          {isEdit ? '変更を保存' : 'タスクを追加'}
        </Button>
      </div>
    </form>
  );
}
