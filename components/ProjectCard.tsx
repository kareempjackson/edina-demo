'use client';

import Image from 'next/image';
import { Project } from '@/lib/types';
import { MessageSquare, Eye, ClipboardList } from 'lucide-react';

const statusConfig: Record<string, { label: string; bg: string }> = {
  open: { label: 'Open for Input', bg: 'var(--color-green)' },
  progress: { label: 'In Progress', bg: 'var(--color-amber)' },
  info: { label: 'Info', bg: 'var(--color-blue)' },
  hearing: { label: 'Hearing', bg: 'var(--color-coral)' },
};

export default function ProjectCard({
  project,
  variant,
  isFirstFeatured = false,
}: {
  project: Project;
  variant: 'featured' | 'grid';
  isFirstFeatured?: boolean;
}) {
  const imgHeight = variant === 'featured' ? (isFirstFeatured ? 270 : 210) : 130;
  const titleSize = variant === 'featured' ? (isFirstFeatured ? 18 : 16) : 15;
  const bodyPadding = variant === 'featured' && isFirstFeatured ? 18 : 16;
  const status = statusConfig[project.status];

  return (
    <div
      className="group"
      style={{
        background: '#fff',
        borderRadius: 12,
        border: '1px solid var(--color-rule)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'border-color .18s cubic-bezier(.4,0,.2,1)',
        cursor: 'pointer',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--color-silver)')}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--color-rule)')}
    >
      {/* Image */}
      <div style={{ position: 'relative', overflow: 'hidden', height: imgHeight }}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={variant === 'featured' ? '(max-width: 1000px) 50vw, 33vw' : '(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw'}
          className="card-img-zoom"
          style={{ objectFit: 'cover' }}
          unoptimized
        />
        {/* Gradient overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            top: '30%',
            background: 'linear-gradient(0deg, rgba(0,0,0,.3) 0%, transparent 100%)',
          }}
        />
        {/* Badge */}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            padding: '3px 8px',
            borderRadius: 3,
            fontSize: 9,
            fontWeight: 700,
            letterSpacing: '.05em',
            textTransform: 'uppercase',
            color: '#fff',
            background: status.bg,
          }}
        >
          {status.label}
        </div>
        {/* Department tag */}
        {variant === 'featured' && project.department && (
          <div
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              padding: '2px 6px',
              borderRadius: 3,
              fontSize: 8.5,
              fontWeight: 700,
              letterSpacing: '.04em',
              background: 'rgba(255,255,255,.88)',
              color: 'var(--color-muted)',
              textTransform: 'uppercase',
            }}
          >
            {project.department}
          </div>
        )}
      </div>

      {/* Body */}
      <div style={{ padding: bodyPadding, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div
          style={{
            fontSize: 9.5,
            fontWeight: 700,
            color: 'var(--color-green)',
            letterSpacing: '.08em',
            textTransform: 'uppercase',
            marginBottom: 4,
          }}
        >
          {project.category}
        </div>
        <h3
          style={{
            fontFamily: 'var(--font-fraunces), serif',
            fontWeight: 500,
            lineHeight: 1.25,
            color: 'var(--color-ink)',
            marginBottom: 5,
            letterSpacing: '-.01em',
            fontSize: titleSize,
          }}
        >
          {project.title}
        </h3>
        <p
          className="line-clamp-2"
          style={{
            fontSize: 12.5,
            color: 'var(--color-muted)',
            lineHeight: 1.5,
            marginBottom: 12,
            flex: 1,
          }}
        >
          {project.excerpt}
        </p>

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: 10,
            borderTop: '1px solid var(--color-tint)',
          }}
        >
          {/* Meta */}
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--color-dim)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 3 }}>
              <MessageSquare size={11} strokeWidth={1.8} />
              {project.comments}
            </span>
            {project.views && (
              <span style={{ fontSize: 11, color: 'var(--color-dim)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 3 }}>
                <Eye size={11} strokeWidth={1.8} />
                {project.views}
              </span>
            )}
            {project.surveyLabel && (
              <span style={{ fontSize: 11, color: 'var(--color-dim)', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 3 }}>
                <ClipboardList size={11} strokeWidth={1.8} />
                {project.surveyLabel}
              </span>
            )}
          </div>

          {/* Phase */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {Array.from({ length: project.totalPhases }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    width: 10,
                    height: 2.5,
                    borderRadius: 1.5,
                    background: i < project.phase ? 'var(--color-green)' : 'var(--color-rule)',
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: 9.5, color: 'var(--color-dim)', fontWeight: 600 }}>
              {project.phase}/{project.totalPhases}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
