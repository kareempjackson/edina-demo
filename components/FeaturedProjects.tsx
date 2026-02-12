import { featuredProjects } from '@/lib/data';
import ProjectCard from './ProjectCard';

export default function FeaturedProjects() {
  return (
    <div
      className="featured-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: '1.1fr 1fr 1fr',
        gap: 12,
      }}
    >
      {featuredProjects.map((project, i) => (
        <ProjectCard
          key={project.id}
          project={project}
          variant="featured"
          isFirstFeatured={i === 0}
        />
      ))}
      <style>{`
        @media (max-width: 1000px) {
          .featured-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .featured-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
