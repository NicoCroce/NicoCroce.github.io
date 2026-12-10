import { useRef, useState } from 'react';
import type { Chapter } from '../data/chapters';
import { useTypingProgress } from '../hooks/useTypingProgress';
import { track } from '../analytics';

type Props = { chapter: Chapter; index: number; reducedMotion: boolean };

export function ChapterView({ chapter, index, reducedMotion }: Props) {
  const answerRef = useRef<HTMLParagraphElement>(null);
  const progress = useTypingProgress(answerRef, reducedMotion);
  const [open, setOpen] = useState(false);

  const typedLength = Math.round(chapter.answer.length * progress);
  const typed = chapter.answer.slice(0, typedLength);
  const rest = chapter.answer.slice(typedLength);
  const typing = progress > 0 && progress < 1;
  const started = progress > 0;
  const detailId = `${chapter.id}-detalle`;
  const number = String(index + 1).padStart(2, '0');

  return (
    <article className="chapter" id={chapter.id} aria-labelledby={`${chapter.id}-pregunta`}>
      <div className="chapter__meta">
        <span>Pregunta {number}</span>
        <span>{chapter.years}</span>
      </div>
      <h2 id={`${chapter.id}-pregunta`} className={`chapter__question${started ? ' is-visible' : ''}`}>
        —{chapter.question}
      </h2>

      <div className="bubble">
        <div className="bubble__head">
          <span className="avatar" aria-hidden="true">NC</span>
          <span className="bubble__title">{chapter.title}</span>
          <span className="bubble__place">· {chapter.place}</span>
        </div>

        <p ref={answerRef} className="bubble__answer">
          <span aria-hidden="true">{typed}</span>
          {typing && <span className="caret" aria-hidden="true" />}
          <span className="bubble__ghost" aria-hidden="true">{rest}</span>
          <span className="sr-only">{chapter.answer}</span>
        </p>

        <div className="bubble__foot">
          <p className="kpi">
            {chapter.kpi} <span className="kpi__label">{chapter.kpiLabel}</span>
          </p>
          <button
            type="button"
            className="more"
            aria-expanded={open}
            aria-controls={detailId}
            onClick={() => {
              if (!open) track('ver_mas', { capitulo: chapter.title });
              setOpen(!open);
            }}
          >
            {open ? 'Ver menos' : 'Ver más'}
          </button>
        </div>

        <div id={detailId} className="detail" hidden={!open}>
          {chapter.detail.map((section) => (
            <section key={section.heading} className="detail__section">
              <h3>{section.heading}</h3>
              <ul>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
          <ul className="tags" aria-label="Tecnologías y herramientas">
            {chapter.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
