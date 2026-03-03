export type Priority = 'high' | 'medium' | 'low';
export type TodoStatus = 'active' | 'completed';

export interface Category {
  id: string;
  name: string;
  color: string;
}

export interface Todo {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: TodoStatus;
  categoryIds: string[];
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface FilterState {
  search: string;
  priority: Priority | 'all';
  status: TodoStatus | 'all';
  categoryId: string;
  sortBy: 'createdAt' | 'dueDate' | 'priority' | 'title';
  sortOrder: 'asc' | 'desc';
}

export interface AppState {
  todos: Todo[];
  categories: Category[];
  filter: FilterState;
  isHydrated: boolean;
}

export type TodoAction =
  | { type: 'ADD_TODO'; payload: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_TODO'; payload: { id: string } & Partial<Omit<Todo, 'id' | 'createdAt'>> }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: string }
  | { type: 'ADD_CATEGORY'; payload: Omit<Category, 'id'> }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'SET_FILTER'; payload: Partial<FilterState> }
  | { type: 'RESET_FILTER' }
  | { type: 'CLEAR_COMPLETED' }
  | { type: 'HYDRATE'; payload: Partial<Pick<AppState, 'todos' | 'categories'>> };
