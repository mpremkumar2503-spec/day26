// Why do we use useCallback in React?

// useCallback memoizes functions so that the same function reference is reused between renders.

// This prevents unnecessary child component re-renders.

// Example:

const handleClick = useCallback(() => {
  setCount(count + 1);
}, [count]);