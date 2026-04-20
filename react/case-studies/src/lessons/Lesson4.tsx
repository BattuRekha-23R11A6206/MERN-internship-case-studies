import React, { createContext, useContext, useReducer } from 'react';

interface ThemeState {
  theme: 'light' | 'dark';
}

type ThemeAction = { type: 'TOGGLE_THEME' };

const ThemeContext = createContext<{
  state: ThemeState;
  dispatch: React.Dispatch<ThemeAction>;
} | null>(null);

const themeReducer = (state: ThemeState, action: ThemeAction): ThemeState => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { theme: state.theme === 'light' ? 'dark' : 'light' };
    default:
      return state;
  }
};

const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, { theme: 'light' });

  return <ThemeContext.Provider value={{ state, dispatch }}>{children}</ThemeContext.Provider>;
};

const ThemeSwitcher: React.FC = () => {
  const context = useContext(ThemeContext);
  if (!context) return null;

  const { state, dispatch } = context;

  return (
    <div className="card">
      <h3>Theme manager</h3>
      <p>Current theme: <strong>{state.theme}</strong></p>
      <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>Toggle Theme</button>
    </div>
  );
};

const Lesson4: React.FC = () => (
  <section className="lesson">
    <h2>Lesson 4: State Management</h2>
    <p>This lesson uses `useReducer` and context to manage application state across components.</p>
    <ThemeProvider>
      <ThemeSwitcher />
    </ThemeProvider>
    <div className="learning-points">
      <h3>Learning points</h3>
      <ul>
        <li>Use `useReducer` for predictable state transitions</li>
        <li>Share state with `Context` provider</li>
        <li>Keep state logic separate from UI</li>
      </ul>
    </div>
  </section>
);

export default Lesson4;
