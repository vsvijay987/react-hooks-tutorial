import React, { useState } from 'react';

// This component demonstrates the use of the useState hook.
// The useState hook is used to add state to functional components.
// It returns an array with two elements: the current state value and a function to update it.
const UseStateDemo = () => {
  // Declare a state variable 'count' with an initial value of 0
  const [count, setCount] = useState(0);
  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">useState Demo</h2>
      {/* Display the current count value */}
      <p className="mt-2">Current Count: {count}</p>
      {/* Button to increment the count value */}
      <button
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
};

export default UseStateDemo;