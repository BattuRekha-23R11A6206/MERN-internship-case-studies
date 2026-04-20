import React, { lazy, Suspense } from 'react';

const LazyFeatureCard = lazy(() => import('./LazyFeatureCard'));

const Lesson9: React.FC = () => (
  <section className="lesson">
    <h2>Lesson 9: Lazy Loading</h2>
    <p>This lesson demonstrates how to defer loading components until they are needed.</p>

    <Suspense fallback={<div className="loading">Loading lazy component…</div>}>
      <LazyFeatureCard />
    </Suspense>

    <div className="learning-points">
      <h3>Learning points</h3>
      <ul>
        <li>Use `React.lazy` to split bundles</li>
        <li>Use `Suspense` to display a fallback while loading</li>
        <li>Improve page performance by loading less upfront</li>
      </ul>
    </div>
  </section>
);

export default Lesson9;
