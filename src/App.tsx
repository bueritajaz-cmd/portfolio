import { useState } from 'react';
import Navbar from './components/navbar';
import Hero from './sections/hero';
import About from './sections/about';
import Services from './sections/services';
import Projects, { projectsData } from './sections/projects';
import ProjectDetail, { type ProjectDetailData } from './sections/projectdetail';

interface ProjectDetailPageProps {
  projectId: string;
  onBack: () => void;
}

function ProjectDetailPage({ projectId, onBack }: ProjectDetailPageProps) {
  const project = projectsData.find((item) => item.id === projectId);

  if (!project) {
    return null;
  }

  const detail: ProjectDetailData = {
    id: project.id,
    title: project.title,
    subtitle: project.subtitle.toLowerCase(),
    problemWords: [
      { text: 'Muchas personas comienzan a' },
      { text: 'cuidar plantas', highlight: true },
      { text: 'con entusiasmo, pero tienen dificultades para mantener ese' },
      { text: 'hábito a largo plazo.', highlight: true },
      { text: 'Olvidar los riegos, desconocer los' },
      { text: 'cuidados específicos', highlight: true },
      { text: 'o perder la motivación termina convirtiendo una actividad sencilla en una' },
      { text: 'tarea difícil de sostener.', highlight: true }
    ],
    solutionWords: [
      { text: 'Desarrollamos EcoGreen, una' },
      { text: 'aplicación', highlight: true },
      { text: 'que centraliza las' },
      { text: 'herramientas necesarias', highlight: true },
      { text: 'para facilitar el cuidado de las plantas. A través de recordatorios' },
      { text: 'personalizados,', highlight: true },
      { text: 'información organizada, contenido' },
      { text: 'educativo', highlight: true },
      { text: 'y desafíos interactivos, buscamos transformar el cuidado diario en un hábito más simple,' },
      { text: 'organizado', highlight: true },
      { text: 'y' },
      { text: 'motivador.', highlight: true }
    ],
    features: [
      {
        label: 'Calendario inteligente',
        description: 'recordatorios personalizados según las necesidades de cada planta.'
      },
      {
        label: 'Biblioteca de plantas',
        description: 'registro y organización de información y cuidados específicos.'
      },
      {
        label: 'Guía educativa',
        description: 'artículos y videos para aprender sobre jardinería.'
      },
      {
        label: 'Desafíos diarios',
        description: 'objetivos que fomentan la constancia y mantienen la motivación.'
      },
      {
        label: 'Gamificación',
        description: 'sistema de puntos, recompensas, logros y personalización de la mascota.'
      }
    ],
    technologies: project.tags,
    githubUrl: project.githubUrl,
    websiteUrl: project.projectUrl,
    liveUrl: project.projectUrl
  };

  return <ProjectDetail project={detail} onBack={onBack} />;
}

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  if (activeProjectId) {
    return (
      <div className="app">
        <Navbar
          onNavigate={() => {
            if (activeProjectId) {
              setActiveProjectId(null);
            }
          }}
        />
        <ProjectDetailPage
          projectId={activeProjectId}
          onBack={() => setActiveProjectId(null)}
        />
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects onSelectProject={setActiveProjectId} />
    </div>
  );
}