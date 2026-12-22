import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { img } from '../lib/img.js';
import { categoryLabel, statusLabel } from '../lib/data.js';

// Card used on the projects grid and in sector previews.
export default function ProjectCard({ project, size = '', index = 0 }) {
  return (
    <Link to={`/projects/${project.slug}`} className={`card ${size}`} data-cursor="View">
      <div className="card-media">
        <img src={img(project.cover)} alt={project.title} loading="lazy" />
        {project.status !== 'completed' && (
          <span className={`tag tag--${project.status}`}>{statusLabel(project.status)}</span>
        )}
      </div>
      <div className="card-info">
        <h3>{project.title}</h3>
        <p>
          <span>{project.location.replace(', Sri Lanka', '')}</span>
          <span>{categoryLabel(project.category)}</span>
        </p>
      </div>
    </Link>
  );
}

export const MotionCard = motion.create(ProjectCard);
