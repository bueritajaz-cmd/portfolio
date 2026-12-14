import React, { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/projectdetail.css';
import ecogreenPreviewRaw from '../assets/egtittle2.svg?raw';

function getCleanSvgDataUrl(rawSvg: string): string {
  const cleaned = rawSvg
    // Quita filtros de sombra/resplandor (<filter> y filter="url(...)")
    .replace(/<filter[\s\S]*?<\/filter>/gi, '')
    .replace(/\sfilter="[^"]*"/gi, '')
    .replace(/filter\s*:\s*url\([^)]*\)\s*;?/gi, '')
    // Quita el contorno/borde de los trazos (stroke)
    .replace(/\sstroke="[^"]*"/gi, ' stroke="none"')
    .replace(/stroke\s*:\s*[^;"]+;?/gi, 'stroke: none;');

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(cleaned)}`;
}

export interface TextSegment {
  text: string;
  highlight?: boolean;
}

export interface FeatureItem {
  label: string;
  description: string;
}

export interface ProjectDetailTranslationItem {
  id: string;
  titlePrefix?: string;
  titleHighlight?: string;
  title?: string;
  subtitle?: string;
  problemWords?: TextSegment[];
  solutionWords?: TextSegment[];
  features?: FeatureItem[];
}

export interface ProjectDetailData {
  id: string;
  titlePrefix?: string;
  titleHighlight?: string;
  title: string;
  subtitle: string;
  problemWords: TextSegment[];
  solutionWords: TextSegment[];
  features: FeatureItem[];
  technologies: string[];
  previewImage?: string;
  liveUrl?: string;
  githubUrl?: string;
  websiteUrl?: string;
}

interface ProjectDetailProps {
  project: ProjectDetailData;
  onBack: () => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({ project, onBack }) => {
  const { t } = useTranslation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [project.id]);

  const rawTranslatedItems = t('projectDetail.items', { returnObjects: true });
  const translatedItems: ProjectDetailTranslationItem[] = Array.isArray(rawTranslatedItems)
    ? rawTranslatedItems
    : [];

  const matchedTranslation = translatedItems.find((item) => item.id === project.id);

  const resolvedTitle = matchedTranslation?.title ?? project.title;
  const resolvedSubtitle = matchedTranslation?.subtitle ?? project.subtitle;
  const resolvedProblemWords =
    Array.isArray(matchedTranslation?.problemWords) && matchedTranslation.problemWords.length > 0
      ? matchedTranslation.problemWords
      : project.problemWords;
  const resolvedSolutionWords =
    Array.isArray(matchedTranslation?.solutionWords) && matchedTranslation.solutionWords.length > 0
      ? matchedTranslation.solutionWords
      : project.solutionWords;
  const resolvedFeatures =
    Array.isArray(matchedTranslation?.features) && matchedTranslation.features.length > 0
      ? matchedTranslation.features
      : project.features;

  const hasEcoGreenSplit = resolvedTitle.toLowerCase() === 'ecogreen';
  const prefix =
    matchedTranslation?.titlePrefix ??
    project.titlePrefix ??
    (hasEcoGreenSplit ? 'Eco' : resolvedTitle);
  const highlight =
    matchedTranslation?.titleHighlight ??
    project.titleHighlight ??
    (hasEcoGreenSplit ? 'Green' : '');

    const cleanEcogreenPreview = useMemo(
    () => getCleanSvgDataUrl(ecogreenPreviewRaw),
    []
  );

  const isEcogreen =
    project.id.toLowerCase() === 'ecogreen' ||
    !project.previewImage ||
    project.previewImage.includes('eg.svg');

  const previewSrc = isEcogreen ? cleanEcogreenPreview : project.previewImage;
  return (
    <section className="project-detail-page">
      <div className="project-detail-container">
        {/* Breadcrumb sin flecha, con "Back" en verde */}
        <div className="project-detail-topbar">
          <nav
            className="project-breadcrumb"
            aria-label={t('projectDetail.breadcrumbAriaLabel', { defaultValue: 'Breadcrumb' })}
          >
            <button type="button" onClick={onBack} className="breadcrumb-back">
              {t('projectDetail.back', { defaultValue: 'Back' })}
            </button>
            <span className="breadcrumb-muted" onClick={onBack}>
              {t('projectDetail.projects', { defaultValue: 'Projects' })}
            </span>
            <span className="breadcrumb-sep">&gt;</span>
            <span className="breadcrumb-current">{resolvedTitle}</span>
          </nav>
        </div>

        {/* Título con "Green" en verde y línea rosa debajo a la izquierda */}
        <header className="project-detail-header">
          <h1 className="project-detail-title">
            <span className="detail-title-main">{prefix}</span>
            {highlight && <span className="detail-title-green">{highlight}</span>}{' '}
            <span className="detail-title-sub">- {resolvedSubtitle}</span>
          </h1>
          <div className="project-detail-underline" />
        </header>

        {/* Grid de 2 columnas: izquierda (problema, solución, features) / derecha (tecnologías) */}
        <div className="project-detail-grid">
          <div className="project-detail-left">
            <article className="detail-card">
              <h2 className="detail-card-title">
                {t('projectDetail.problemTitle', {
                  defaultValue: '¿Que problema venimos a resolver?'
                })}
              </h2>
              <p className="detail-card-text">
                {resolvedProblemWords.map((item, idx) => (
                  <React.Fragment key={idx}>
                    {item.highlight ? (
                      <span className="detail-green">{item.text}</span>
                    ) : (
                      item.text
                    )}
                    {idx < resolvedProblemWords.length - 1 ? ' ' : ''}
                  </React.Fragment>
                ))}
              </p>
            </article>

            <article className="detail-card">
              <h2 className="detail-card-title">
                {t('projectDetail.solutionTitle', {
                  defaultValue: '¿Como lo solucionamos?'
                })}
              </h2>
              <p className="detail-card-text">
                {resolvedSolutionWords.map((item, idx) => (
                  <React.Fragment key={idx}>
                    {item.highlight ? (
                      <span className="detail-green">{item.text}</span>
                    ) : (
                      item.text
                    )}
                    {idx < resolvedSolutionWords.length - 1 ? ' ' : ''}
                  </React.Fragment>
                ))}
              </p>
            </article>

            <article className="detail-card">
              <h2 className="detail-card-title">
                {t('projectDetail.featuresTitle', { defaultValue: 'Key Features' })}
              </h2>
              <ul className="detail-features-list">
                {resolvedFeatures.map((feat, idx) => (
                  <li key={idx}>
                    <span className="detail-green">- {feat.label}:</span> {feat.description}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <aside className="project-detail-right">
            <div className="detail-preview-box">
              {previewSrc && (
                <img
                  src={previewSrc}
                  alt={t('projectDetail.previewAlt', {
                    title: resolvedTitle,
                    defaultValue: `Vista previa de ${resolvedTitle}`
                  })}
                  className="detail-preview-img"
                />
              )}
            </div>

            <div className="project-detail-links">
              <a
                href={project.githubUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="detail-link-btn"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
                <span>{t('projectDetail.github', { defaultValue: 'Github' })}</span>
              </a>

              <a
                href="https://www.ecogren.online"
                target="_blank"
                rel="noreferrer"
                className="detail-link-btn"
              >
                <span>{t('projectDetail.website', { defaultValue: 'Sitio Web' })}</span>
                <span className="link-arrow">↗</span>
              </a>
            </div>

            <h2 className="detail-tech-heading">
              <span className="detail-tech-icon">&lt;/&gt;</span>{' '}
              {t('projectDetail.technologiesTitle', { defaultValue: 'Technologies used' })}
            </h2>

            <div className="detail-tech-pills">
              {project.technologies.map((tech, idx) => (
                <span key={idx} className="detail-tech-pill">
                  {tech}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;