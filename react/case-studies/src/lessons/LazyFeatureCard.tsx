import React from 'react';

const LazyFeatureCard: React.FC = () => (
  <div className="card">
    <h3>Lazy loaded content</h3>
    <p>This component was loaded only when you opened Lesson 9, reducing initial bundle cost.</p>
    <ul>
      <li>Better startup performance</li>
      <li>Smaller initial JavaScript bundle</li>
      <li>Only load heavy code when needed</li>
    </ul>
  </div>
);

export default LazyFeatureCard;
