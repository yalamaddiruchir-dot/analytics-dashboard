import React, { createContext, useContext, useState } from 'react';

const FilterContext = createContext(null);

export const FilterProvider = ({ children }) => {
  const [dateRange, setDateRange] = useState('30d');
  const [department, setDepartment] = useState('All');

  return (
    <FilterContext.Provider value={{ dateRange, setDateRange, department, setDepartment }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
};
