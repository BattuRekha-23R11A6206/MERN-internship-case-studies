import React from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, technologies }) => (
  <div className="card">
    <h3>{title}</h3>
    <p>{description}</p>
    <strong>Tech stack:</strong>
    <ul>
      {technologies.map((tech) => (
        <li key={tech}>{tech}</li>
      ))}
    </ul>
  </div>
);

const Lesson1: React.FC = () => {
  const projects: ProjectCardProps[] = [
    {
      title: 'Portfolio Dashboard',
      description: 'Build a responsive portfolio dashboard using typed React components.',
      technologies: ['TypeScript', 'React', 'CSS Modules'],
    },
    {
      title: 'Investment Tracker',
      description: 'Create a component library for a finance dashboard with strict props.',
      technologies: ['React', 'TypeScript', 'Context API'],
    },
  ];

  return (
    <section className="lesson">
      <h2>Lesson 1: TSX & Typed Components</h2>
      <p>This lesson demonstrates how to write React components with TypeScript props and arrays of typed data.</p>
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
      <div className="learning-points">
        <h3>Learning points</h3>
        <ul>
          <li>Use `React.FC` and prop interfaces</li>
          <li>Type arrays passed into components</li>
          <li>Keep UI and data strongly typed</li>
        </ul>
      </div>
    </section>
  );
};

export default Lesson1;
