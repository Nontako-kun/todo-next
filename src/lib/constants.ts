import type { Category, FilterState, Priority } from '@/types/todo';

export const PRIORITY_CONFIG: Record<Priority, { label: string; color: string; dot: string }> = {
  high:   { label: '高', color: 'bg-red-100 text-red-700 border-red-200',       dot: 'bg-red-500' },
  medium: { label: '中', color: 'bg-yellow-100 text-yellow-700 border-yellow-200', dot: 'bg-yellow-500' },
  low:    { label: '低', color: 'bg-green-100 text-green-700 border-green-200',  dot: 'bg-green-500' },
};

export const CATEGORY_COLORS = [
  'blue', 'purple', 'pink', 'green', 'yellow', 'orange', 'red', 'gray',
] as const;

export type CategoryColor = typeof CATEGORY_COLORS[number];

export const CATEGORY_COLOR_CLASSES: Record<CategoryColor, { bg: string; text: string; border: string; dot: string }> = {
  blue:   { bg: 'bg-blue-100',   text: 'text-blue-700',   border: 'border-blue-200',   dot: 'bg-blue-500' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200', dot: 'bg-purple-500' },
  pink:   { bg: 'bg-pink-100',   text: 'text-pink-700',   border: 'border-pink-200',   dot: 'bg-pink-500' },
  green:  { bg: 'bg-green-100',  text: 'text-green-700',  border: 'border-green-200',  dot: 'bg-green-500' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-200', dot: 'bg-yellow-500' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  red:    { bg: 'bg-red-100',    text: 'text-red-700',    border: 'border-red-200',    dot: 'bg-red-500' },
  gray:   { bg: 'bg-gray-100',   text: 'text-gray-700',   border: 'border-gray-200',   dot: 'bg-gray-500' },
};

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'work',     name: '仕事',     color: 'blue'   },
  { id: 'personal', name: '個人',     color: 'purple' },
  { id: 'shopping', name: '買い物',   color: 'green'  },
];

export const INITIAL_FILTER_STATE: FilterState = {
  search: '',
  priority: 'all',
  status: 'all',
  categoryId: 'all',
  sortBy: 'createdAt',
  sortOrder: 'desc',
};

export const STORAGE_KEY = 'todo-next-v1';
