import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/navbar.css';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isClickScrolling, setIsClickScrolling] = useState(false);
  const [isLightMode, setIsLightMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('portfolio-theme');
    return saved === 'light';
  });
  const { t, i18n } = useTranslation();

  const isSpanish = i18n.resolvedLanguage === 'es' || i18n.language?.startsWith('es');

  useEffect(() => {
    const root = document.documentElement;
    if (isLightMode) {
      root.setAttribute('data-theme', 'light');
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
      localStorage.setItem('portfolio-theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
      localStorage.setItem('portfolio-theme', 'dark');
    }
  }, [isLightMode]);

  const toggleTheme = () => {
    setIsLightMode((prev) => !prev);
  };

  const toggleLanguage = () => {
    i18n.changeLanguage(isSpanish ? 'en' : 'es');
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    setIsClickScrolling(true);

    if (onNavigate) {
      onNavigate(id);
    }

    setTimeout(() => {
      if (id === 'home') {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } else {
        const targetSection = document.getElementById(id);
        if (targetSection) {
          const navHeight = 70;
          const elementPosition = targetSection.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    }, 50);

    setTimeout(() => {
      setIsClickScrolling(false);
    }, 850);
  };

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const handleScroll = () => {
      if (isClickScrolling) return;

      const scrollPosition = window.scrollY + 120;

      sections.forEach((section) => {
        const target = section as HTMLElement;
        const top = target.offsetTop;
        const height = target.offsetHeight;
        const id = target.getAttribute('id') || '';

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(id);
        }
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isClickScrolling]);

  return (
    <nav className="navbar">
      <button
        type="button"
        className="theme-toggle-btn"
        onClick={toggleTheme}
        aria-label={t('navbar.changeTheme', { defaultValue: 'Toggle theme' })}
        title={t('navbar.changeTheme', { defaultValue: 'Toggle theme' })}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4.5" fill="currentColor" />
          <path d="M12 2v2" />
          <path d="M12 20v2" />
          <path d="m4.93 4.93 1.41 1.41" />
          <path d="m17.66 17.66 1.41 1.41" />
          <path d="M2 12h2" />
          <path d="M20 12h2" />
          <path d="m6.34 17.66-1.41 1.41" />
          <path d="m19.07 4.93-1.41 1.41" />
        </svg>
      </button>

      <div className="nav-right">
        <div className="nav-links">
          <a
            href="#home"
            className={`nav-item ${activeSection === 'home' ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            {t('navbar.home')}
          </a>
          <a
            href="#about"
            className={`nav-item ${activeSection === 'about' ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'about')}
          >
            {t('navbar.about')}
          </a>
          <a
            href="#services"
            className={`nav-item ${activeSection === 'services' ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'services')}
          >
            {t('navbar.services')}
          </a>
          <a
            href="#projects"
            className={`nav-item ${activeSection === 'projects' ? 'active' : ''}`}
            onClick={(e) => handleNavClick(e, 'projects')}
          >
            {t('navbar.projects')}
          </a>
        </div>

        <button
          type="button"
          className="lang-btn"
          onClick={toggleLanguage}
          aria-label={t('navbar.changeLanguage')}
        >
          {isSpanish ? 'ES' : 'EN'}
        </button>
      </div>
    </nav>
  );
}