import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, useParams } from 'react-router-dom';
import UseStateDemo from './UseStateDemo';
import UseEffectDemo from './UseEffectDemo';
import UseContextDemo from './UseContextDemo';
import UseMemoDemo from './UseMemoDemo';
import UseCallbackDemo from './UseCallbackDemo';
import UseRefDemo from './UseRefDemo';
import UseReducerDemo from './UseReducerDemo';
import ParentChildDemo from './ParentChildDemo';
import ReactMemoDemo from './ReactMemoDemo';

// Dynamic Route Component
const DynamicRouteDemo = () => {
  const { id } = useParams();
  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold">Dynamic Route Demo</h2>
      <p>Dynamic Route ID: {id}</p>
    </div>
  );
};

const RouterDemo = () => {
  return (
    <Router>
      <div className="p-4 border rounded shadow-md">
        <h2 className="text-xl font-bold">React Router Demo</h2>
        <nav className="mt-4">
          <ul className="flex space-x-4">
            <li><Link className="text-blue-500" to="/use-state">useState</Link></li>
            <li><Link className="text-blue-500" to="/use-effect">useEffect</Link></li>
            <li><Link className="text-blue-500" to="/use-context">useContext</Link></li>
            <li><Link className="text-blue-500" to="/use-memo">useMemo</Link></li>
            <li><Link className="text-blue-500" to="/use-callback">useCallback</Link></li>
            <li><Link className="text-blue-500" to="/use-ref">useRef</Link></li>
            <li><Link className="text-blue-500" to="/use-reducer">useReducer</Link></li>
            <li><Link className="text-blue-500" to="/dynamic/123">Dynamic Route</Link></li>
            <li><Link className="text-blue-500" to="/parent-child">Parent-Child</Link></li>
            <li><Link className="text-blue-500" to="/react-memo">React.memo</Link></li>
          </ul>
        </nav>
        <div className="mt-4">
          <Routes>
            <Route path="/use-state" element={<UseStateDemo />} />
            <Route path="/use-effect" element={<UseEffectDemo />} />
            <Route path="/use-context" element={<UseContextDemo />} />
            <Route path="/use-memo" element={<UseMemoDemo />} />
            <Route path="/use-callback" element={<UseCallbackDemo />} />
            <Route path="/use-ref" element={<UseRefDemo />} />
            <Route path="/use-reducer" element={<UseReducerDemo />} />
            <Route path="/dynamic/:id" element={<DynamicRouteDemo />} />
            <Route path="/parent-child" element={<ParentChildDemo />} />
            <Route path="/react-memo" element={<ReactMemoDemo />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

export default RouterDemo;