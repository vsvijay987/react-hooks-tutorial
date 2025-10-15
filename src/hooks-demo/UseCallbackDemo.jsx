import React, { useState, useCallback } from 'react';

// Memoized Child Component
const ChildComponent = React.memo(({ onIncrement }) => {
  console.log('ChildComponent rendered');
  return (
    <div>
      <button
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
        onClick={onIncrement}
      >
        Increment Count (Child)
      </button>
    </div>
  );
});

const UseCallbackDemo = () => {
  const [count, setCount] = useState(0);
  const [otherCount, setOtherCount] = useState(0);

  console.log('UseCallbackDemo (Parent) rendered');

  // Memoize the increment function to prevent unnecessary re-renders
  const increment = useCallback(() => {
    setCount((prevCount) => prevCount + 1);
  }, []);

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">useCallback Demo</h2>
      <p className="mt-2">Count: {count}</p>
      <p className="mt-2">Other Count: {otherCount}</p>
      <button
        className="mt-2 px-4 py-2 bg-gray-500 text-white rounded"
        onClick={() => setOtherCount(otherCount + 1)}
      >
        Increment Other Count (Parent)
      </button>
      <ChildComponent onIncrement={increment} />
    </div>
  );
};

export default UseCallbackDemo;