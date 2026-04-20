import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';

const Lesson3: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const view = searchParams.get('view') || 'overview';

  const setView = (selected: string) => {
    setSearchParams({ view: selected });
  };

  return (
    <section className="lesson">
      <h2>Lesson 3: Routing</h2>
      <p>This lesson explains how React Router manages page state with URL parameters and query strings.</p>

      <div className="tab-navigation">
        <button className={view === 'overview' ? 'active' : ''} onClick={() => setView('overview')}>
          Overview
        </button>
        <button className={view === 'details' ? 'active' : ''} onClick={() => setView('details')}>
          Details
        </button>
        <button className={view === 'summary' ? 'active' : ''} onClick={() => setView('summary')}>
          Summary
        </button>
      </div>

      <div className="lesson-content">
        {view === 'overview' && (
          <div>
            <h3>Overview</h3>
            <p>You can switch application screens using route links and query strings.</p>
          </div>
        )}
        {view === 'details' && (
          <div>
            <h3>Details</h3>
            <p>Route state is part of the URL and can be bookmarked or shared.</p>
          </div>
        )}
        {view === 'summary' && (
          <div>
            <h3>Summary</h3>
            <p>React Router is ideal for building single-page applications with multiple views.</p>
          </div>
        )}
      </div>

      <div className="card">
        <h3>Route helper</h3>
        <p>Current query value: <strong>{view}</strong></p>
        <p>
          Use the URL to keep view state in sync:
          <code> ?view=overview </code>
        </p>
        <p>
          Example link: <Link to="/lesson3?view=details">/lesson3?view=details</Link>
        </p>
      </div>
    </section>
  );
};

export default Lesson3;
