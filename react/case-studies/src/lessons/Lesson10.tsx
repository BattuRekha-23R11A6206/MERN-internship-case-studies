import React, { useMemo, useState } from 'react';

type BundleOption = 'react' | 'zustand' | 'router' | 'testing';

const bundleSizes: Record<BundleOption, number> = {
  react: 40,
  zustand: 8,
  router: 12,
  testing: 15,
};

const Lesson10: React.FC = () => {
  const [selected, setSelected] = useState<BundleOption[]>(['react']);

  const totalSize = useMemo(
    () => selected.reduce((sum, item) => sum + bundleSizes[item], 0),
    [selected]
  );

  const toggleOption = (option: BundleOption) => {
    setSelected((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option]
    );
  };

  return (
    <section className="lesson">
      <h2>Lesson 10: Bundle Analysis</h2>
      <p>This lesson helps you understand how imports and libraries affect final bundle size.</p>

      <div className="card">
        <h3>Select included packages</h3>
        {Object.keys(bundleSizes).map((key) => {
          const option = key as BundleOption;
          return (
            <button
              key={option}
              type="button"
              className={selected.includes(option) ? 'active' : ''}
              onClick={() => toggleOption(option)}
            >
              {option} ({bundleSizes[option]} KB)
            </button>
          );
        })}
      </div>

      <div className="card">
        <h3>Estimate</h3>
        <p>Selected libraries: {selected.join(', ') || 'None'}</p>
        <p>Total estimated bundle size: <strong>{totalSize} KB</strong></p>
      </div>

      <div className="learning-points">
        <h3>Learning points</h3>
        <ul>
          <li>Only import packages you actually use</li>
          <li>Lazy loading can reduce initial bundle size</li>
          <li>Measure bundle impact before adding large dependencies</li>
        </ul>
      </div>
    </section>
  );
};

export default Lesson10;
