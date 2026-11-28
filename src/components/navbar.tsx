import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import '../styles/navbar.css';

interface NavbarProps {
  onNavigate?: (sectionId: string) => void;
}

export default function Navbar({ onNavigate }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [isClickScrolling, setIsClickScrolling] = useState(false);
  const { t, i18n } = useTranslation();

  const isSpanish = i18n.resolvedLanguage === 'es' || i18n.language?.startsWith('es');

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
    }, 800);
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
      {/* Menú a la derecha */}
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