import '../styles/hero.css';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import img from '../assets/portfolioimagenv1.jpeg';

export default function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsModalOpen(false);
    };
    if (isModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  return (
    <section id="home" className="hero-container">
      <div className="hero-card">
        <div className="hero-grid">
          <div className="hero-left">
            <h2 className="hero-subtitle">
              <span>{t('hero.role.part1', { fallbackLng: [], defaultValue: '' })}</span>
              <span className="text-rosa">{t('hero.role.rosa')}</span>
              <span>{t('hero.role.connector')}</span>
              <br />
              <span>{t('hero.role.part2', { fallbackLng: [], defaultValue: '' })}</span>
              <span className="text-verde">{t('hero.role.verde')}</span>
              <span>{t('hero.role.part3', { fallbackLng: [], defaultValue: '' })}</span>
            </h2>
            <p className="hero-description">
              {t('hero.description')}
            </p>

            <div className="tech-container">
              <button className="tech-tag">UI / UX Design</button>
              <button className="tech-tag">Figma</button>
              <button className="tech-tag">HTML5 & CSS3</button>
              <button className="tech-tag">JavaScript</button>
              <button className="tech-tag">React</button>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn-projects">
                {t('hero.viewProjects')}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7A865F"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="12" y1="4" x2="12" y2="20" />
                  <polyline points="19 13 12 20 5 13" />
                </svg>
              </a>

              <button
                type="button"
                className="btn-contact"
                onClick={() => setIsModalOpen(true)}
              >
                {t('hero.contactMe')}
                <svg
                  width="24"
                  height="18"
                  viewBox="0 0 24 18"
                  fill="none"
                >
                  <rect
                    x="1.5"
                    y="1.5"
                    width="21"
                    height="15"
                    stroke="#7A865F"
                    strokeWidth="2.5"
                    rx="1"
                  />
                  <path
                    d="M 2 3 Q 12 12 22 3"
                    stroke="#7A865F"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/bueritajaz-cmd"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="GitHub"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#F7F2EA">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/jazmin-buera-7b1881387"
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon"
                aria-label="LinkedIn"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="#F7F2EA">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-image-card">
              <img src={img} alt="Hero" className="hero-image" />
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label={t('contactModal.closeModal')}
            >
              ✕
            </button>

            <h3 className="modal-title">
  {t('contactModal.title')}
  <span className="text-rosa">
    {t('contactModal.titleAccent', { fallbackLng: [], defaultValue: '' })}
  </span>
</h3>
            <p className="modal-subtitle">
              {t('contactModal.subtitle')}
            </p>

            <div className="modal-info-list">
              <div className="modal-info-item">
                <div className="modal-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7A865F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>
                <div className="modal-info-text">
                  <span className="modal-label">{t('contactModal.email')}</span>
                  <a href="mailto:jazminbueraailen@gmail.com" className="modal-value">
                    jazminbueraailen@gmail.com
                  </a>
                </div>
              </div>

              <div className="modal-info-item">
                <div className="modal-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7A865F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="modal-info-text">
                  <span className="modal-label">{t('contactModal.whatsapp')}</span>
                  <a
                    href={`https://wa.me/5491165889632?text=${encodeURIComponent(t('contactModal.whatsappMessage'))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="modal-value"
                  >
                    +54 9 11 6588-9632
                  </a>
                </div>
              </div>

              <div className="modal-info-item">
                <div className="modal-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7A865F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="modal-info-text">
                  <span className="modal-label">{t('contactModal.address')}</span>
                  <p className="modal-value">{t('contactModal.addressValue')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}