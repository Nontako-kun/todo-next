import { STORAGE_KEY } from './constants';
import type { AppState } from '@/types/todo';

type PersistedState = Pick<AppState, 'todos' | 'categories'>;

export function loadFromStorage(): PersistedState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PersistedState) : null;
  } catch {
    return null;
  }
}

export function saveToStorage(data: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    console.warn('Failed to persist to localStorage');
  }
}
