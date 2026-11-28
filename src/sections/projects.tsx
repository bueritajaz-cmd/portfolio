import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import imgeg1 from '../assets/imgeg1.jpeg';
import imgeg2 from '../assets/imgeg2.jpeg';
import imgeg3 from '../assets/imgeg3.jpeg';
import '../styles/projects.css';

export interface DescriptionSegment {
  text: string;
  highlight?: boolean;
}

export interface RoleEntry {
  role: string;
  focus: string;
}

export interface ProjectTranslationItem {
  id: string;
  title?: string;
  subtitle?: string;
  descriptionSegments?: DescriptionSegment[];
  roles?: RoleEntry[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  descriptionSegments: DescriptionSegment[];
  tags: string[];
  roles?: RoleEntry[];
  githubUrl: string;
  projectUrl: string;
  images?: string[];
}

const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'ecogreen',
    title: 'EcoGreen',
    subtitle: 'Mobile app',
    descriptionSegments: [
      { text: 'Mobile app', highlight: true },
      { text: ' for plant care that encourages sustainable ' },
      { text: 'habits', highlight: true },
      { text: ' through ' },
      { text: 'personalized', highlight: true },
      { text: ' reminders, plant ' },
      { text: 'tracking', highlight: true },
      { text: ', ' },
      { text: 'educational', highlight: true },
      { text: ' resources, and ' },
      { text: 'gamification', highlight: true },
      { text: ' experiences. A digital solution combining technology and ' },
      { text: 'functional design', highlight: true },
      { text: ' to make plant care simpler, more organized, and ' },
      { text: 'motivating', highlight: true },
      { text: '.' }
    ],
    tags: [
      'React Native',
      'TypeScript',
      'Node.js',
      'Express.js',
      'REST API',
      'MySQL',
      'Figma',
      'Canva',
      'Expo',
      'JavaScript',
      'GitHub / Git'
    ],
    roles: [
      { role: 'Frontend', focus: 'Component Architecture' },
      { role: 'UI/UX', focus: 'User-centered Design' },
      { role: 'Project Coordinator', focus: 'Teamwork & Organization' }
    ],
    githubUrl: 'https://github.com/bueritajaz-cmd/ecogreen-portfolio',
    projectUrl: '#',
    images: [imgeg1, imgeg2, imgeg3]
  }
];

export const projectsData: ProjectItem[] = DEFAULT_PROJECTS;

interface ProjectRowProps {
  project: ProjectItem;
  onSelect: (projectId: string) => void;
}

const ProjectRow: React.FC<ProjectRowProps> = ({ project, onSelect }) => {
  const { t } = useTranslation();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animationRef = useRef<Animation | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const animation = track.animate(
      [
        { transform: 'translate3d(0, 0, 0)' },
        { transform: 'translate3d(-50%, 0, 0)' }
      ],
      {
        duration: 24000,
        iterations: Infinity,
        easing: 'linear'
      }
    );

    animationRef.current = animation;

    return () => {
      animation.cancel();
      animationRef.current = null;
    };
  }, [project.tags]);

  const handleMarqueeEnter = () => {
    if (animationRef.current) {
      animationRef.current.playbackRate = 0.4;
    }
  };

  const handleMarqueeLeave = () => {
    if (animationRef.current) {
      animationRef.current.playbackRate = 1;
    }
  };

  return (
    <div className="project-row">
      <div className="project-box project-box-left">
        {project.images && project.images.length >= 3 && (
          <div className="project-collage-grid">
            <div className="project-collage-tall">
              <img
                src={project.images[2]}
                alt={`${project.title} vista principal`}
                className="project-gallery-img"
                loading="lazy"
              />
            </div>

            <div className="project-collage-top">
              <img
                src={project.images[0]}
                alt={`${project.title} captura 1`}
                className="project-gallery-img"
                loading="lazy"
              />
            </div>

            <div className="project-collage-bottom">
              <img
                src={project.images[1]}
                alt={`${project.title} captura 2`}
                className="project-gallery-img"
                loading="lazy"
              />
            </div>
          </div>
        )}
      </div>

      <div className="project-center-spacer" />

      <div className="project-box project-box-right">
        <div>
          <h3 className="project-heading">
            <span className="project-name">{project.title}</span>{' '}
            <span className="project-type">- {project.subtitle}</span>
          </h3>

          <p className="project-description">
            {project.descriptionSegments.map((segment, idx) =>
              segment.highlight ? (
                <span key={idx} className="desc-highlight">
                  {segment.text}
                </span>
              ) : (
                <React.Fragment key={idx}>{segment.text}</React.Fragment>
              )
            )}
          </p>

          <div
            className="project-tech-marquee"
            onMouseEnter={handleMarqueeEnter}
            onMouseLeave={handleMarqueeLeave}
          >
            <div ref={trackRef} className="project-tech-track">
              {[...project.tags, ...project.tags].map((tech, idx) => (
                <button
                  key={`${tech}-${idx}`}
                  type="button"
                  className="project-tech-pill"
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {project.roles && project.roles.length > 0 && (
            <div className="project-roles-section">
              <p className="project-roles-title">
                {t('projects.rolePrefix', { defaultValue: 'Mi ' })}
                <span className="project-role-accent">
                  {t('projects.roleAccent', { defaultValue: 'rol' })}
                </span>
                {t('projects.roleSuffix', { defaultValue: ' dentro del proyecto:' })}
              </p>
              <ul className="project-roles-list">
                {project.roles.map((item, idx) => (
                  <li key={idx} className="project-role-row">
                    <span className="project-role-left">
                      <span className="project-role-dash" aria-hidden="true">-</span>
                      <span>{item.role}</span>
                    </span>
                    <span className="project-role-focus">{item.focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="project-card-actions">
          {project.githubUrl && project.githubUrl !== '#' && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('projects.githubAriaLabel', {
                title: project.title,
                defaultValue: `Ver código de ${project.title} en GitHub`
              })}
              className="project-github-btn"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>
          )}

          <button
            type="button"
            className="project-view-btn"
            onClick={() => onSelect(project.id)}
          >
            {t('projects.viewProject', { defaultValue: 'View project' })}
          </button>
        </div>
      </div>
    </div>
  );
};

interface ProjectsProps {
  onSelectProject: (projectId: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onSelectProject }) => {
  const { t } = useTranslation();
  const listRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const rawTranslatedItems = t('projects.items', { returnObjects: true });
  const translatedItems: ProjectTranslationItem[] = Array.isArray(rawTranslatedItems)
    ? rawTranslatedItems
    : [];

  const localizedProjects: ProjectItem[] = DEFAULT_PROJECTS.map((baseItem) => {
    const match = translatedItems.find((item) => item.id === baseItem.id);
    if (!match) return baseItem;

    return {
      ...baseItem,
      title: match.title ?? baseItem.title,
      subtitle: match.subtitle ?? baseItem.subtitle,
      descriptionSegments:
        Array.isArray(match.descriptionSegments) && match.descriptionSegments.length > 0
          ? match.descriptionSegments
          : baseItem.descriptionSegments,
      roles:
        Array.isArray(match.roles) && match.roles.length > 0
          ? match.roles
          : baseItem.roles
    };
  });

  useEffect(() => {
    const handleScroll = () => {
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const startOffset = windowHeight * 0.65;
      const totalDistance = rect.height - windowHeight * 0.25;

      if (totalDistance <= 0) {
        setScrollProgress(0);
        return;
      }

      const rawProgress = (startOffset - rect.top) / totalDistance;
      const clamped = Math.max(0, Math.min(1, rawProgress));
      setScrollProgress(clamped);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="projects" className="projects-container">
      <div className="projects-card">
        <h2 className="projects-title">
          {t('projects.sectionTitle', { defaultValue: 'Projects & Creations' })}
        </h2>
        <hr className="projects-divider" />

        <div ref={listRef} className="projects-list">
          <div className="project-single-axis" aria-hidden="true">
            <div className="project-single-line" />
            <span
              className="project-single-dot"
              style={{ top: `${scrollProgress * 100}%` }}
            />
          </div>

          {localizedProjects.map((project) => (
            <ProjectRow
              key={project.id}
              project={project}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;