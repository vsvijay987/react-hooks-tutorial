import React, { useReducer, useEffect } from 'react';

// This component demonstrates the use of the useReducer hook.
// The useReducer hook is used for managing complex state logic.

const initialState = { count: 0 };
console.log('initialState: ', initialState);

// Reducer function to handle state transitions
const reducer = (state, action) => {
  switch (action.type) {
    case 'increment':
      return { count: state.count + 1 };
    case 'decrement':
      return { count: state.count - 1 };
    case 'reset':
      return initialState;
    default:
      throw new Error('Unknown action type');
  }
};

const UseReducerDemo = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Log on initial render
  useEffect(() => {
    console.log('UseReducerDemo component mounted');
    return () => {
      console.log('UseReducerDemo component unmounted');
    };
  }, []);

  // Log on every render
  useEffect(() => {
    console.log('UseReducerDemo component rendered');
  });

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">useReducer Demo</h2>
      {/* Display the current count */}
      <p className="mt-2">Count: {state.count}</p>
      {/* Buttons to dispatch actions */}
      <button
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
        onClick={() => dispatch({ type: 'increment' })}
      >
        Increment
      </button>
      <button
        className="mt-2 ml-2 px-4 py-2 bg-red-500 text-white rounded"
        onClick={() => dispatch({ type: 'decrement' })}
      >
        Decrement
      </button>
      <button
        className="mt-2 ml-2 px-4 py-2 bg-gray-500 text-white rounded"
        onClick={() => dispatch({ type: 'reset' })}
      >
        Reset
      </button>
    </div>
  );
};

export default UseReducerDemo;