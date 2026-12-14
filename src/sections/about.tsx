import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download } from 'lucide-react';
import fotoPersonal from '../assets/fotopersonal.png';
import htmlLightIcon from '../assets/htmliconing.svg';
import '../styles/about.css';

interface TechMeta {
  label: string;
  category: string;
  scale: number;
}

const TECH_CONFIG: Record<string, TechMeta> = {
  // Muy chicos -> aumentan (scale 1.3 - 1.35)
  canva: { label: 'Canva', category: 'Design Tool', scale: 1.3 },
  entityf: { label: 'EntityF', category: 'ORM', scale: 2 },
  express: { label: 'Express.js', category: 'Backend', scale: 1.3 },
  expressjs: { label: 'Express.js', category: 'Backend', scale: 1.5 },
  html: { label: 'HTML5 & CSS3', category: 'Frontend', scale: 2 },
  react: { label: 'React', category: 'Frontend', scale: 1.3 },
  visualstudio: { label: 'Visual Studio', category: 'IDE', scale: 2 },

  // Muy grandes -> se achican más (scale 0.75)
  figma: { label: 'Figma', category: 'UI/UX Design', scale: 1 },
  firebase: { label: 'Firebase', category: 'Backend / BaaS', scale: 1 },
  javascript: { label: 'JavaScript', category: 'Language', scale: 1 },
  js: { label: 'JavaScript', category: 'Language', scale: 0.75 },
  vscode: { label: 'VS Code', category: 'Code Editor', scale: 1 },
  visualstudiocode: { label: 'VS Code', category: 'Code Editor', scale: 0.75 },

  // Grandes -> se achican un poco (scale 0.85)
  node: { label: 'Node.js', category: 'Backend', scale: 0.85 },
  nodejs: { label: 'Node.js', category: 'Backend', scale: 1 },
  postman: { label: 'Postman', category: 'API Testing', scale: 1 },
  powershell: { label: 'PowerShell', category: 'Terminal', scale: 1.3 },
  trello: { label: 'Trello', category: 'Project Mgmt', scale: 1 },
  typescript: { label: 'TypeScript', category: 'Language', scale: 1 },
  ts: { label: 'TypeScript', category: 'Language', scale: 0.85 },
  vercel: { label: 'Vercel', category: 'Deployment', scale: 1 },

  // Tamaño base (scale 1)
  expo: { label: 'Expo', category: 'Mobile', scale: 1.2 },
  github: { label: 'Git & GitHub', category: 'Version Control', scale: 1.1 },
  mongodb: { label: 'MongoDB', category: 'Database', scale: 1.2 },
  postgresql: { label: 'PostgreSQL', category: 'Database', scale: 1.2 },
  prisma: { label: 'Prisma', category: 'ORM', scale: 1.1 },
  python: { label: 'Python', category: 'Language', scale: 1 },
  sql: { label: 'SQL & MySQL', category: 'Database', scale: 1.3 },
  vite: { label: 'Vite', category: 'Build Tool', scale: 1.1 },
};

const iconModules = import.meta.glob<string>('../icons/*.{svg,png}', {
  eager: true,
  import: 'default',
});

const techList = Object.entries(iconModules).map(([path, src]) => {
  const rawName = (path.split('/').pop() ?? '').replace(/\.(svg|png)$/, '');
  const key = rawName.toLowerCase().replace(/[^a-z0-9]/g, '');
  const meta = TECH_CONFIG[key] ?? {
    label: rawName,
    category: 'Tool',
    scale: 1,
  };

  return {
    key: rawName,
    src,
    ...meta,
  };
});

const midIndex = Math.ceil(techList.length / 2);
const FIRST_ROW_ITEMS = techList.slice(0, midIndex);
const SECOND_ROW_ITEMS = techList.slice(midIndex);

interface StackMarqueeRowProps<T> {
  items: T[];
  direction: 'left' | 'right';
  duration?: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  rowClassName?: string;
}

function StackMarqueeRow<T>({
  items,
  direction,
  duration = 28000,
  renderItem,
  rowClassName = '',
}: StackMarqueeRowProps<T>) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const animRef = useRef<Animation | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || items.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const keyframes =
      direction === 'left'
        ? [
            { transform: 'translate3d(0, 0, 0)' },
            { transform: 'translate3d(-50%, 0, 0)' },
          ]
        : [
            { transform: 'translate3d(-50%, 0, 0)' },
            { transform: 'translate3d(0, 0, 0)' },
          ];

    const animation = track.animate(keyframes, {
      duration,
      iterations: Infinity,
      easing: 'linear',
    });

    animRef.current = animation;

    return () => {
      animation.cancel();
      animRef.current = null;
    };
  }, [items, direction, duration]);

  const handleMouseEnter = () => {
    if (animRef.current) {
      animRef.current.playbackRate = 0.4;
    }
  };

  const handleMouseLeave = () => {
    if (animRef.current) {
      animRef.current.playbackRate = 1;
    }
  };

  return (
    <div
      className={`stack-marquee-row ${rowClassName}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div ref={trackRef} className="stack-marquee-track">
        {[...items, ...items].map((item, index) => (
          <React.Fragment key={index}>{renderItem(item, index)}</React.Fragment>
        ))}
      </div>
    </div>
  );
}

export const TechStack = () => {
  const { t } = useTranslation();
  const [isLightTheme, setIsLightTheme] = useState(() =>
    document.documentElement.getAttribute('data-theme') === 'light' ||
    document.documentElement.classList.contains('light-theme')
  );

  useEffect(() => {
    const root = document.documentElement;
    const updateTheme = () => {
      setIsLightTheme(
        root.getAttribute('data-theme') === 'light' ||
          root.classList.contains('light-theme')
      );
    };

    const observer = new MutationObserver(updateTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });

    return () => observer.disconnect();
  }, []);

  const midIndex = Math.ceil(techList.length / 2);
  const firstRowItems = techList.slice(0, midIndex);
  const secondRowItems = techList.slice(midIndex);

  const renderTechCard = (tech: (typeof techList)[number], idx: number) => {
    const isHtml = tech.key.toLowerCase().replace(/[^a-z0-9]/g, '') === 'html';
    const iconSrc = isLightTheme && isHtml ? htmlLightIcon : tech.src;

    return (
      <div key={`${tech.key}-${idx}`} className="stack-card" title={tech.label}>
        <div className="stack-icon-wrapper">
          <img
            src={iconSrc}
            alt={tech.label}
            className="stack-icon"
            style={{ transform: `scale(${tech.scale})` }}
          />
        </div>
        <span className="stack-name">{tech.label}</span>
        <span className="stack-category">{tech.category}</span>
      </div>
    );
  };

  return (
    <div className="tech-stack-section">
      <h3 className="stack-title">{t('about.stackTitle')}</h3>

      <div className="stack-rows-wrapper">
        <StackMarqueeRow
          items={FIRST_ROW_ITEMS}
          direction="left"
          duration={30000}
          renderItem={(tech, idx) => renderTechCard(tech, idx)}
        />
        <StackMarqueeRow
          items={SECOND_ROW_ITEMS}
          direction="right"
          duration={30000}
          renderItem={(tech, idx) => renderTechCard(tech, idx)}
        />
      </div>
    </div>
  );
};

export default function About() {
  const [showCvMenu, setShowCvMenu] = useState(false);
  const { t, i18n } = useTranslation();

  const isSpanish = i18n.resolvedLanguage === 'es' || i18n.language?.startsWith('es');

  return (
    <section id="about" className="about-container">
      <div className="about-card">
        <div className="about-hero">
          <div className="profile-image-container">
            <img
              src={fotoPersonal}
              alt={t('about.profileAlt')}
              className="profile-image"
            />
          </div>

          <div className="about-content">
            <h2 className="about-name">Jazmin Buera</h2>
            
            <div className="about-text-wrapper">
              <p className="about-description">{t('about.p1')}</p>
              <p className="about-description">{t('about.p2')}</p>
              <p className="about-description">{t('about.p3')}</p>
            </div>

            <div className="cv-dropdown-container">
              <button
                type="button"
                className="btn-contact"
                onClick={() => setShowCvMenu(!showCvMenu)}
                aria-expanded={showCvMenu}
                aria-haspopup="menu"
              >
                {t('about.downloadCv')}
                <Download size={16} aria-hidden="true" />
              </button>

              {showCvMenu && (
                <div className="cv-dropdown-menu" role="menu">
                  {isSpanish ? (
                    <>
                      <a
                        href="/CV IT vf (2).pdf"
                        download="CV_Jazmin_Buera_WebDev_ES.pdf"
                        className="dropdown-item"
                        role="menuitem"
                      >
                        {t('about.cvWebEs')}
                      </a>
                      <a
                        href="/CV design vf.pdf"
                        download="CV_Jazmin_Buera_UIUX_ES.pdf"
                        className="dropdown-item"
                        role="menuitem"
                      >
                        {t('about.cvDesignEs')}
                      </a>
                    </>
                  ) : (
                    <>
                      <a
                        href="/CV IT vf ing.pdf"
                        download="CV_Jazmin_Buera_WebDev_EN.pdf"
                        className="dropdown-item"
                        role="menuitem"
                      >
                        {t('about.cvWebEn')}
                      </a>
                      <a
                        href="/CV design vf ing.pdf"
                        download="CV_Jazmin_Buera_UIUX_EN.pdf"
                        className="dropdown-item"
                        role="menuitem"
                      >
                        {t('about.cvDesignEn')}
                      </a>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <TechStack />
      </div>
    </section>
  );
}