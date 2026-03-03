'use client';

import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { DEFAULT_CATEGORIES, INITIAL_FILTER_STATE } from '@/lib/constants';
import { loadFromStorage, saveToStorage } from '@/lib/storage';
import type { AppState, TodoAction } from '@/types/todo';

const initialState: AppState = {
  todos: [],
  categories: DEFAULT_CATEGORIES,
  filter: INITIAL_FILTER_STATE,
  isHydrated: false,
};

function todoReducer(state: AppState, action: TodoAction): AppState {
  const now = new Date().toISOString();

  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [
          {
            ...action.payload,
            id: uuidv4(),
            createdAt: now,
            updatedAt: now,
          },
          ...state.todos,
        ],
      };

    case 'UPDATE_TODO':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload.id
            ? { ...t, ...action.payload, updatedAt: now }
            : t
        ),
      };

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter((t) => t.id !== action.payload),
      };

    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.payload
            ? {
                ...t,
                status: t.status === 'active' ? 'completed' : 'active',
                updatedAt: now,
              }
            : t
        ),
      };

    case 'ADD_CATEGORY':
      return {
        ...state,
        categories: [
          ...state.categories,
          { ...action.payload, id: uuidv4() },
        ],
      };

    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter((c) => c.id !== action.payload),
        todos: state.todos.map((t) => ({
          ...t,
          categoryIds: t.categoryIds.filter((id) => id !== action.payload),
        })),
      };

    case 'SET_FILTER':
      return {
        ...state,
        filter: { ...state.filter, ...action.payload },
      };

    case 'RESET_FILTER':
      return {
        ...state,
        filter: INITIAL_FILTER_STATE,
      };

    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter((t) => t.status !== 'completed'),
      };

    case 'HYDRATE':
      return {
        ...state,
        todos: action.payload.todos ?? state.todos,
        categories: action.payload.categories ?? state.categories,
        isHydrated: true,
      };

    default:
      return state;
  }
}

interface TodoContextValue {
  state: AppState;
  dispatch: React.Dispatch<TodoAction>;
}

const TodoContext = createContext<TodoContextValue | null>(null);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    const saved = loadFromStorage();
    if (saved) {
      dispatch({ type: 'HYDRATE', payload: saved });
    } else {
      dispatch({ type: 'HYDRATE', payload: {} });
    }
  }, []);

  useEffect(() => {
    if (!state.isHydrated) return;
    saveToStorage({ todos: state.todos, categories: state.categories });
  }, [state.todos, state.categories, state.isHydrated]);

  return (
    <TodoContext.Provider value={{ state, dispatch }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodoContext must be used within TodoProvider');
  return ctx;
}
