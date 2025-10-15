import React, { useState, useMemo } from 'react';

// This component demonstrates the use of the useMemo hook.
// The useMemo hook is used to memoize the result of an expensive calculation.
// It recomputes the memoized value only when its dependencies change.
const UseMemoDemo = () => {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  // Expensive calculation function
  const expensiveCalculation = (num) => {
    console.log('Performing expensive calculation...');
    let result = 0;
    for (let i = 0; i < 1000000000; i++) {
      result += num;
    }
    return result;
  };

  // Memoize the result of the expensive calculation
  const memoizedValue = useMemo(() => expensiveCalculation(count), [count]);

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">useMemo Demo</h2>
      {/* Display the memoized value */}
      <p className="mt-2">Memoized Value: {memoizedValue}</p>
      {/* Button to increment the count value */}
      <button
        className="mt-2 px-4 py-2 bg-red-500 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment Count
      </button>
      {/* Button to increment the other count value */}
      <button
        className="mt-2 ml-2 px-4 py-2 bg-gray-500 text-white rounded"
        onClick={() => setOtherCount(otherCount + 1)}
      >
        Increment Other Count
      </button>
      {/* Display the other count value */}
      <p className="mt-2">Other Count: {otherCount}</p>
    </div>
  );
};

export default UseMemoDemo;