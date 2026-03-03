import { useTodoContext } from '@/context/TodoContext';
import { applyFilters } from '@/lib/todo-utils';
import type { Category, FilterState, Todo } from '@/types/todo';
import { useMemo } from 'react';

export function useTodos() {
  const { state, dispatch } = useTodoContext();
  const filteredTodos = useMemo(
    () => applyFilters(state.todos, state.filter),
    [state.todos, state.filter]
  );

  function addTodo(data: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) {
    dispatch({ type: 'ADD_TODO', payload: data });
  }

  function updateTodo(id: string, data: Partial<Omit<Todo, 'id' | 'createdAt'>>) {
    dispatch({ type: 'UPDATE_TODO', payload: { id, ...data } });
  }

  function deleteTodo(id: string) {
    dispatch({ type: 'DELETE_TODO', payload: id });
  }

  function toggleTodo(id: string) {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  }

  function addCategory(data: Omit<Category, 'id'>) {
    dispatch({ type: 'ADD_CATEGORY', payload: data });
  }

  function deleteCategory(id: string) {
    dispatch({ type: 'DELETE_CATEGORY', payload: id });
  }

  function setFilter(filter: Partial<FilterState>) {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }

  function resetFilter() {
    dispatch({ type: 'RESET_FILTER' });
  }

  function clearCompleted() {
    dispatch({ type: 'CLEAR_COMPLETED' });
  }

  return {
    todos: state.todos,
    filteredTodos,
    categories: state.categories,
    filter: state.filter,
    isHydrated: state.isHydrated,
    addTodo,
    updateTodo,
    deleteTodo,
    toggleTodo,
    addCategory,
    deleteCategory,
    setFilter,
    resetFilter,
    clearCompleted,
  };
}
