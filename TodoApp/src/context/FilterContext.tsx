
import { createContext, useContext, useState, type ReactNode } from 'react';
import type { FilterType } from './types'; // types.ts se import karein
 // types.ts se import karein

// 1. Context ka dabba banaya
interface FilterContextType {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

// 2. Provider Component jo state handle karega
export const FilterProvider = ({ children }: { children: ReactNode }) => {
  // Default value 'all' hai jaisa image_c63c98.png mein dikh raha hai
  const [filter, setFilter] = useState<FilterType>('all');

  return (
    <FilterContext.Provider value={{ filter, setFilter }}>
      {children}
    </FilterContext.Provider>
  );
};

// 3. Custom Hook taaki components easily filter use kar sakein
export const useFilter = () => {
  const context = useContext(FilterContext);
  if (!context) throw new Error("useFilter must be used within FilterProvider");
  return context;
};