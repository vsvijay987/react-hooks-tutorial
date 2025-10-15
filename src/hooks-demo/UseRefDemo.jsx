import React, { useRef } from 'react';

// This component demonstrates the use of the useRef hook.
const UseRefDemo = () => {
  const inputRef = useRef(null);

  const focusInput = () => {
    // Access the DOM node and focus the input field
    inputRef.current.focus();
  };

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">useRef Demo</h2>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type something..."
        className="mt-2 px-4 py-2 border rounded w-full"
      />
      <button
        className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded"
        onClick={focusInput}
      >
        Focus Input
      </button>
    </div>
  );
};

export default UseRefDemo;