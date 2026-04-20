import React, { useMemo, useState } from 'react';

type FeatureCategory = 'UI' | 'Backend' | 'Integration';

interface FeatureItem {
  id: number;
  title: string;
  category: FeatureCategory;
  active: boolean;
}

const initialFeatures: FeatureItem[] = [
  { id: 1, title: 'Real-time notifications', category: 'UI', active: true },
  { id: 2, title: 'Secure API contract', category: 'Backend', active: false },
  { id: 3, title: 'Third-party auth', category: 'Integration', active: true },
];

const Lesson2: React.FC = () => {
  const [category, setCategory] = useState<FeatureCategory | 'All'>('All');

  const filteredFeatures = useMemo(
    () => initialFeatures.filter((feature) => category === 'All' || feature.category === category),
    [category]
  );

  return (
    <section className="lesson">
      <h2>Lesson 2: Mastering Type Safety</h2>
      <p>Learn how TypeScript enums and generics help enforce correctness across React application data.</p>

      <div className="filter-controls">
        <button className={category === 'All' ? 'active' : ''} onClick={() => setCategory('All')}>
          All features
        </button>
        <button className={category === 'UI' ? 'active' : ''} onClick={() => setCategory('UI')}>
          UI features
        </button>
        <button className={category === 'Backend' ? 'active' : ''} onClick={() => setCategory('Backend')}>
          Backend features
        </button>
        <button className={category === 'Integration' ? 'active' : ''} onClick={() => setCategory('Integration')}>
          Integration features
        </button>
      </div>

      <div className="card">
        <h3>Feature list</h3>
        <ul>
          {filteredFeatures.map((feature) => (
            <li key={feature.id}>
              <strong>{feature.title}</strong> — {feature.category} — {feature.active ? 'Active' : 'Inactive'}
            </li>
          ))}
        </ul>
      </div>

      <div className="learning-points">
        <h3>Learning points</h3>
        <ul>
          <li>Use TypeScript union types for category safety</li>
          <li>Use `useMemo` for calculated state</li>
          <li>Render strongly typed lists</li>
        </ul>
      </div>
    </section>
  );
};

export default Lesson2;
