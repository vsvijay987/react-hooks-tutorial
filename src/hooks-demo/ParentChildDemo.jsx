import React, { useState, memo } from 'react';

// Child component wrapped with React.memo to prevent unnecessary re-renders
const Child = memo(({ count, onIncrement }) => {
  console.log('Child component rendered');
  return (
    <div className="p-4 border rounded shadow-md">
      <h3 className="text-lg font-bold">Child Component</h3>
      <p>Count from Parent: {count}</p>
      <button
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={onIncrement}
      >
        Increment in Child
      </button>
    </div>
  );
});

const ParentChildDemo = () => {
  const [parentCount, setParentCount] = useState(0);
  const [childCount, setChildCount] = useState(0);

  console.log('Parent component rendered');

  const incrementParent = () => {
    setParentCount(parentCount + 1);
  };

  const incrementChild = () => {
    setChildCount(childCount + 1);
  };

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">Parent-Child Re-rendering Demo</h2>
      {/* Parent Component */}
      <p>Parent Count: {parentCount}</p>
      <button
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
        onClick={incrementParent}
      >
        Increment Parent Count
      </button>

      {/* Child Component */}
      <Child count={childCount} onIncrement={incrementChild} />
    </div>
  );
};

export default ParentChildDemo;