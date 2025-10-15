import React, { useState, useEffect } from 'react';

// This component demonstrates various useEffect scenarios.
// The useEffect hook lets you perform side effects in your components.
// Side effects include data fetching, subscriptions, or manually changing the DOM.
const UseEffectDemo = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);

  // useEffect with no dependencies (runs on every render)
  useEffect(() => {
    console.log('Component rendered or updated');
  });

  // useEffect with an empty dependency array (runs only once after the initial render)
  useEffect(() => {
    console.log('Component mounted');
  }, []);

  // useEffect with specific dependencies (runs when 'count' changes)
  useEffect(() => {
    console.log(`Count changed to ${count}`);
  }, [count]);

  // Fetch data example
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => response.json())
      .then((json) => setData(json));
  }, []);

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">useEffect Demo</h2>
      {/* Display the current count value */}
      <p className="mt-2">Count: {count}</p>
      {/* Button to increment the count value */}
      <button
        className="mt-2 px-4 py-2 bg-green-500 text-white rounded"
        onClick={() => setCount(count + 1)}
      >
        Increment Count
      </button>
      <div className="mt-4">
        <h3>Fetched Data:</h3>
        {/* Display fetched data or a loading message */}
        {data ? <pre>{JSON.stringify(data, null, 2)}</pre> : <p>Loading...</p>}
      </div>
    </div>
  );
};

export default UseEffectDemo;