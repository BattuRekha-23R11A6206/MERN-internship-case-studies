import React, { useCallback, useMemo, useState } from 'react';

const expensiveCount = (count: number) => {
  let result = 0;
  for (let i = 0; i < 20000000; i += 1) {
    result += count;
  }
  return result;
};

const Lesson8: React.FC = () => {
  const [count, setCount] = useState(1);
  const [text, setText] = useState('');

  const total = useMemo(() => expensiveCount(count), [count]);
  const handleTextChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    setText(event.target.value);
  }, []);

  return (
    <section className="lesson">
      <h2>Lesson 8: Memoization</h2>
      <p>This lesson shows how `useMemo` and `useCallback` can reduce unnecessary work.</p>

      <div className="card">
        <h3>Heavy calculation</h3>
        <p>Count: {count}</p>
        <p>Computed total: {total}</p>
        <button type="button" onClick={() => setCount((current) => current + 1)}>
          Increase count
        </button>
      </div>

      <div className="card">
        <h3>Memoized input</h3>
        <input value={text} onChange={handleTextChange} placeholder="Type here" />
        <p>Typed text: {text}</p>
      </div>

      <div className="learning-points">
        <h3>Learning points</h3>
        <ul>
          <li>Use `useMemo` to avoid expensive recalculations</li>
          <li>Wrap handlers in `useCallback` to preserve identity</li>
          <li>Optimize components with stable props and references</li>
        </ul>
      </div>
    </section>
  );
};

export default Lesson8;
