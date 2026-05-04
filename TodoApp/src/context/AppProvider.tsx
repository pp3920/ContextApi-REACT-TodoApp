import React from 'react';
import { TodoProvider } from './TodoContext';
import { ThemeProvider } from './ThemeContext';
import { FilterProvider } from './FilterContext';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <FilterProvider>
        <TodoProvider>
          {children}
        </TodoProvider>
      </FilterProvider>
    </ThemeProvider>
  );
};