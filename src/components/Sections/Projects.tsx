import { projects } from '@/data/portfolio';
import SectionHeading from '@/components/UI/SectionHeading';
import ProjectCard from '@/components/UI/ProjectCard';

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 md:py-40">
      <div className="section-container">
        <SectionHeading
          title="Projects"
          subtitle="Featured work that showcases my technical skills and problem-solving abilities"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
