import React, { useState } from 'react';

// Memoized Child Component
const ChildComponent = ({ count }) => {
  console.log('ChildComponent rendered');
  return <div>Child Count: {count}</div>;
};

const MemoizedChild = React.memo(ChildComponent);

const ReactMemoDemo = () => {
  const [parentCount, setParentCount] = useState(0);
  const [childCount, setChildCount] = useState(0);

  console.log('ReactMemoDemo (Parent) rendered');

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">React.memo Demo</h2>
      <div className="mb-4">
        <button
          className="mr-4 px-4 py-2 bg-blue-500 text-white rounded"
          onClick={() => setParentCount(parentCount + 1)}
        >
          Increment Parent Count
        </button>
        <button
          className="px-4 py-2 bg-green-500 text-white rounded"
          onClick={() => setChildCount(childCount + 1)}
        >
          Increment Child Count
        </button>
      </div>
      <div className="mb-4">Parent Count: {parentCount}</div>
      <ChildComponent count={childCount} />
    </div>
  );
};

export default ReactMemoDemo;