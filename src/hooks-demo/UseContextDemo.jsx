import React, { useContext, useState, useMemo } from 'react';

// Create a Context
// Context provides a way to pass data through the component tree without having to pass props manually at every level.
const ThemeContext = React.createContext();

// This component demonstrates the use of the useContext hook.
const UseContextDemo = () => {
  const [theme, setTheme] = useState('light');

  // Memoize the context value to prevent unnecessary re-renders
  const contextValue = useMemo(() => ({ theme, setTheme }), [theme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      <div className={`p-4 border rounded shadow-md ${theme === 'light' ? 'bg-white' : 'bg-gray-800 text-white'}`}>
        <h2 className="text-xl font-bold">useContext Demo</h2>
        {/* Render the ThemeToggler component */}
        <ThemeToggler />
      </div>
    </ThemeContext.Provider>
  );
};

const ThemeToggler = () => {
  // Consume the context using useContext
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div className="mt-4">
      {/* Display the current theme */}
      <p>Current Theme: {theme}</p>
      {/* Button to toggle between light and dark themes */}
      <button
        className="mt-2 px-4 py-2 bg-purple-500 text-white rounded"
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      >
        Toggle Theme
      </button>
    </div>
  );
};

export default UseContextDemo;