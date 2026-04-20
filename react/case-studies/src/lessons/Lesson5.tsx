import React from 'react';

interface TestCase {
  name: string;
  status: 'pass' | 'fail';
  message: string;
}

const testCases: TestCase[] = [
  { name: 'Render login form', status: 'pass', message: 'Form appears correctly with labels and inputs.' },
  { name: 'Validate email input', status: 'pass', message: 'Email validation rejects invalid email strings.' },
  { name: 'Handle submit flow', status: 'fail', message: 'Submit button should disable while request is in flight.' },
];

const Lesson5: React.FC = () => (
  <section className="lesson">
    <h2>Lesson 5: Testing & Debugging</h2>
    <p>Use this lesson to understand unit test structure and how to inspect failing cases.</p>

    <div className="card">
      <h3>Sample test results</h3>
      {testCases.map((test) => (
        <div key={test.name} className={`test-result status-${test.status}`}>
          <div className="test-header">
            <span>{test.name}</span>
            <span className={`test-status status-${test.status}`}>{test.status.toUpperCase()}</span>
          </div>
          <div className="test-details">{test.message}</div>
        </div>
      ))}
    </div>

    <div className="learning-points">
      <h3>Learning points</h3>
      <ul>
        <li>Write test descriptions that explain expected behavior</li>
        <li>Use `jest` or `vitest` to assert component behavior</li>
        <li>Fix failing cases by reading the error and reproducing it locally</li>
      </ul>
    </div>
  </section>
);

export default Lesson5;
