import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '@/data/portfolio';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group glass rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:scale-[1.02]"
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-bg-tertiary">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-accent-dark/20 flex items-center justify-center">
          <span className="text-4xl font-bold font-[family-name:var(--font-heading)] text-white/20 group-hover:text-white/30 transition-colors duration-300">
            {project.title}
          </span>
        </div>
        {project.featured && (
          <div className="absolute top-3 right-3 px-3 py-1 bg-accent/90 text-white text-xs font-semibold rounded-full backdrop-blur-sm">
            Featured
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-500" />
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-text-primary mb-3 group-hover:text-accent-light transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-text-secondary text-sm leading-relaxed mb-6 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium bg-accent/10 text-accent-light rounded-lg border border-accent/20"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-accent-light transition-colors duration-200"
          >
            <Github size={16} />
            Source
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-accent-light transition-colors duration-200"
            >
              <ExternalLink size={16} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
