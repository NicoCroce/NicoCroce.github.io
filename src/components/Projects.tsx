import { PROJECTS, WRITING } from '../data/projects';
import { track } from '../analytics';

type LinkProps = { href: string; children: React.ReactNode; className?: string; event: Record<string, string> };

function ExternalLink({ href, children, className, event }: LinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer" onClick={() => track('link_proyecto', event)}>
      {children}
      <span aria-hidden="true"> ↗</span>
      <span className="sr-only"> (se abre en una pestaña nueva)</span>
    </a>
  );
}

export function Projects() {
  return (
    <section id="proyectos" className="projects" aria-labelledby="proyectos-titulo">
      <div className="chapter__meta">
        <span>Proyectos</span>
        <span>{PROJECTS.length} y contando</span>
      </div>
      <h2 id="proyectos-titulo" className="projects__question">—Mostrame lo que construiste.</h2>
      <p className="projects__intro">
        Algunos los hice en el trabajo y otros por mi cuenta, para aprender y compartir. Casi todos son open source.
      </p>

      <ul className="projects__grid">
        {PROJECTS.map((project) => (
          <li key={project.id} className="project">
            <div className="project__meta">
              <span>{project.kind}</span>
              <span>{project.date}</span>
            </div>
            <h3 className="project__name">{project.name}</h3>
            <p className="project__summary">{project.summary}</p>
            {project.highlight && <p className="project__highlight">{project.highlight}</p>}
            <ul className="tags" aria-label="Tecnologías">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <ul className="project__links">
              {project.links.map((link) => (
                <li key={link.href}>
                  <ExternalLink className="pill" href={link.href} event={{ proyecto: project.name, link: link.label }}>
                    {link.label}
                  </ExternalLink>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="writing">
        <h3 className="writing__title">También escribo sobre esto</h3>
        <ul>
          {WRITING.map((post) => (
            <li key={post.href}>
              <ExternalLink href={post.href} event={{ proyecto: 'Publicación', link: post.href }}>{post.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
