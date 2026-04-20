import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

// Import all lesson components
import Lesson1 from './lessons/Lesson1';
import Lesson2 from './lessons/Lesson2';
import Lesson3 from './lessons/Lesson3';
import Lesson4 from './lessons/Lesson4';
import Lesson5 from './lessons/Lesson5';
import Lesson6 from './lessons/Lesson6';
import Lesson7 from './lessons/Lesson7';
import Lesson8 from './lessons/Lesson8';
import Lesson9 from './lessons/Lesson9';
import Lesson10 from './lessons/Lesson10';

// ------------------ MAIN APP WITH ROUTING ------------------

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <h1>React TypeScript Case Studies</h1>
          <nav className="main-nav">
            <Link to="/">Home</Link>
            <Link to="/lesson1">Lesson 1</Link>
            <Link to="/lesson2">Lesson 2</Link>
            <Link to="/lesson3">Lesson 3</Link>
            <Link to="/lesson4">Lesson 4</Link>
            <Link to="/lesson5">Lesson 5</Link>
            <Link to="/lesson6">Lesson 6</Link>
            <Link to="/lesson7">Lesson 7</Link>
            <Link to="/lesson8">Lesson 8</Link>
            <Link to="/lesson9">Lesson 9</Link>
            <Link to="/lesson10">Lesson 10</Link>
          </nav>
        </header>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/lesson1" element={<Lesson1 />} />
            <Route path="/lesson2" element={<Lesson2 />} />
            <Route path="/lesson3" element={<Lesson3 />} />
            <Route path="/lesson4" element={<Lesson4 />} />
            <Route path="/lesson5" element={<Lesson5 />} />
            <Route path="/lesson6" element={<Lesson6 />} />
            <Route path="/lesson7" element={<Lesson7 />} />
            <Route path="/lesson8" element={<Lesson8 />} />
            <Route path="/lesson9" element={<Lesson9 />} />
            <Route path="/lesson10" element={<Lesson10 />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

// ------------------ HOME COMPONENT ------------------

const Home: React.FC = () => (
  <div className="home">
    <h2>Welcome to React TypeScript Case Studies</h2>
    <div className="lesson-grid">
      <div className="lesson-card">
        <h3>Lesson 1: TSX & Typed Components</h3>
        <p>Smart Portfolio Dashboard - Learn props interfaces and component typing</p>
        <Link to="/lesson1">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 2: Mastering Type Safety</h3>
        <p>Secure Banking Dashboard - Advanced typing patterns and generics</p>
        <Link to="/lesson2">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 3: Routing</h3>
        <p>Type-Safe Route Parameters with React Router</p>
        <Link to="/lesson3">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 4: State Management</h3>
        <p>Context Providers & Zustand with TypeScript</p>
        <Link to="/lesson4">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 5: Testing & Debugging</h3>
        <p>Jest, Linting, and Best Practices</p>
        <Link to="/lesson5">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 6: Zustand Slices</h3>
        <p>Modular State Architecture</p>
        <Link to="/lesson6">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 7: Advanced State Management</h3>
        <p>Middleware, Persistence, and Async Patterns</p>
        <Link to="/lesson7">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 8: Memoization</h3>
        <p>useMemo, useCallback, and React.memo</p>
        <Link to="/lesson8">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 9: Lazy Loading</h3>
        <p>Dynamic Imports for Performance</p>
        <Link to="/lesson9">Start Lesson →</Link>
      </div>
      
      <div className="lesson-card">
        <h3>Lesson 10: Bundle Analysis</h3>
        <p>Impact of types and libraries on bundle size</p>
        <Link to="/lesson10">Start Lesson →</Link>
      </div>
    </div>
  </div>
);

export default App;
