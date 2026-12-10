import { CHAPTERS } from './data/chapters';
import { ChapterView } from './components/ChapterView';
import { Glow } from './components/Glow';
import { Projects } from './components/Projects';
import { useReducedMotion } from './hooks/useReducedMotion';
import { track } from './analytics';

const EMAIL = 'ingcrocenicolas@outlook.com';
const LINKEDIN = 'https://www.linkedin.com/in/nicol%C3%A1s-croce-05160260';
const GITHUB = 'https://github.com/NicoCroce';

export function App() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="page">
      <a className="skip" href="#historia">Saltar a la historia</a>
      <Glow still={reducedMotion} />

      <header className="topbar">
        <nav className="topbar__nav" aria-label="Secciones">
          <a href="#historia">Una entrevista en {CHAPTERS.length} preguntas</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero">
        <h1 className="hero__title">
          —Te cuento<br />
          <em>sobre mí.</em>
        </h1>
        <p className="hero__lead">
          Soy <strong>Nicolás Croce</strong>. Engineering Manager, arquitecto de software y líder técnico full stack. Hace años que
          la IA aplicada es parte de mi flujo de trabajo.
        </p>
      </section>

      <main id="historia" className="story">
        {CHAPTERS.map((chapter, index) => (
          <ChapterView key={chapter.id} chapter={chapter} index={index} reducedMotion={reducedMotion} />
        ))}
        <Projects />
      </main>

      <footer id="contacto" className="closing">
        <p className="closing__title">
          —¿Y ahora? <em>Hablemos.</em>
        </p>
        <ul className="closing__links">
          <li><a href={`mailto:${EMAIL}`} onClick={() => track('contacto', { canal: 'mail' })}>{EMAIL}</a></li>
          <li><a href={LINKEDIN} target="_blank" rel="noreferrer" onClick={() => track('contacto', { canal: 'linkedin' })}>LinkedIn</a></li>
          <li><a href={GITHUB} target="_blank" rel="noreferrer" onClick={() => track('contacto', { canal: 'github' })}>GitHub</a></li>
        </ul>
      </footer>
    </div>
  );
}
