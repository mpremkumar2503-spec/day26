// What problem does useMemo solve?

// useMemo optimizes performance by memoizing expensive calculations.

// It prevents unnecessary recalculations when the component re-renders.

// Example: 

const expensiveValue = useMemo(() => {
  return calculateHeavyData(data);
}, [data]);