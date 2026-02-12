'use client';

import { allProjects } from '@/lib/data';
import ProjectCard from './ProjectCard';

export default function AllProjects() {
  return (
    <>
      <div
        className="all-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
        }}
      >
        {allProjects.map((project) => (
          <ProjectCard key={project.id} project={project} variant="grid" />
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: 24 }}>
        <button
          style={{
            background: '#fff',
            border: '1px solid var(--color-rule)',
            color: 'var(--color-muted)',
            padding: '9px 24px',
            borderRadius: 6,
            fontSize: 12.5,
            fontWeight: 600,
            fontFamily: 'inherit',
            transition: 'all .18s cubic-bezier(.4,0,.2,1)',
            cursor: 'pointer',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-green)';
            e.currentTarget.style.color = 'var(--color-green)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'var(--color-rule)';
            e.currentTarget.style.color = 'var(--color-muted)';
          }}
        >
          Load More Projects
        </button>
      </div>
      <style>{`
        @media (max-width: 1000px) {
          .all-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          .all-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
