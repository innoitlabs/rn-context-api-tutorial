// CounterContext.js
import React, { createContext, useState, useContext } from 'react';

// 1. Create the Context
const CounterContext = createContext();

// 2. Create a Provider Component
export const CounterProvider = ({ children }) => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prevCount) => prevCount + 1);
  };

  const decrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  // The value prop of the Provider will be accessible to all consumers
  return (
    <CounterContext.Provider value={{ count, increment, decrement }}>
      {children}
    </CounterContext.Provider>
  );
};

// 3. Create a custom hook to use the Counter Context
export const useCounter = () => {
  const context = useContext(CounterContext);
  if (context === undefined) {
    throw new Error('useCounter must be used within a CounterProvider');
  }
  return context;
};
