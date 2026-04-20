import React, { useEffect, useState } from 'react';

interface Notification {
  id: number;
  message: string;
  date: string;
}

const fetchNotifications = (): Promise<Notification[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: 1, message: 'Server deployment completed', date: '2026-04-04' },
        { id: 2, message: 'New user signup event captured', date: '2026-04-03' },
      ]);
    }, 700);
  });

const Lesson7: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchNotifications().then((items) => {
      setNotifications(items);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const stored = window.localStorage.getItem('lesson7-notifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
      setSaved(true);
    }
  }, []);

  useEffect(() => {
    if (notifications.length) {
      window.localStorage.setItem('lesson7-notifications', JSON.stringify(notifications));
    }
  }, [notifications]);

  return (
    <section className="lesson">
      <h2>Lesson 7: Advanced State Management</h2>
      <p>This lesson simulates async data loading and persists state using localStorage.</p>

      {loading ? (
        <div className="loading">Loading notifications…</div>
      ) : (
        <div className="card">
          <h3>Notifications</h3>
          <ul>
            {notifications.map((notification) => (
              <li key={notification.id}>
                <strong>{notification.message}</strong> — {notification.date}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="card">
        <h3>Persistence</h3>
        <p>{saved ? 'Loaded notifications from local storage.' : 'Notifications are persisted after first load.'}</p>
      </div>

      <div className="learning-points">
        <h3>Learning points</h3>
        <ul>
          <li>Use `useEffect` for side effects and async loading</li>
          <li>Persist state safely with `localStorage`</li>
          <li>Keep asynchronous UI responsive with loading states</li>
        </ul>
      </div>
    </section>
  );
};

export default Lesson7;
