export interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

export type Action =
  | { type: 'ADD'; payload: string }
  | { type: 'TOGGLE'; payload: string }
  | { type: 'DELETE'; payload: string }
  | { type: 'EDIT'; payload: { id: string; text: string } }
  | { type: 'CLEAR_COMPLETED' };

export type Theme = 'light' | 'dark';
export type FilterType = 'all' | 'active' | 'completed';