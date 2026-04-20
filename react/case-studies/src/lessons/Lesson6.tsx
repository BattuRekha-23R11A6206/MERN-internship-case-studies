import React, { useState } from 'react';
import create from 'zustand';

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface TaskStore {
  tasks: Task[];
  toggleTask: (id: number) => void;
  addTask: (title: string) => void;
}

const useTaskStore = create<TaskStore>((set) => ({
  tasks: [
    { id: 1, title: 'Design project board', completed: false },
    { id: 2, title: 'Create reusable components', completed: true },
  ],
  toggleTask: (id) => set((state) => ({
    tasks: state.tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ),
  })),
  addTask: (title) => set((state) => ({
    tasks: [...state.tasks, { id: Date.now(), title, completed: false }],
  })),
}));

const Lesson6: React.FC = () => {
  const [title, setTitle] = useState('');
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);

  return (
    <section className="lesson">
      <h2>Lesson 6: Zustand Slices</h2>
      <p>Learn how Zustand lets us build lightweight global state stores for React.</p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (title.trim().length) {
            addTask(title.trim());
            setTitle('');
          }
        }}
      >
        <input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="New task title" />
        <button type="submit">Add task</button>
      </form>

      {tasks.map((task) => (
        <div key={task.id} className={`task ${task.completed ? 'completed' : ''}`}>
          <div className="task-header">
            <h4>{task.title}</h4>
            <div className="task-actions">
              <button onClick={() => toggleTask(task.id)}>{task.completed ? 'Undo' : 'Complete'}</button>
            </div>
          </div>
        </div>
      ))}

      <div className="learning-points">
        <h3>Learning points</h3>
        <ul>
          <li>Define Zustand store slices with typed actions</li>
          <li>Read and update shared state from any component</li>
          <li>Avoid prop drilling with lightweight stores</li>
        </ul>
      </div>
    </section>
  );
};

export default Lesson6;
