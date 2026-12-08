/**
 * Renders any Lesson as a consistent textbook chapter:
 *   1 Introduction · 2 Concept · 3 Notes · 4 Visuals · 5 Example
 *   6 Exam preparation · 7 Quick revision · 8 Quiz & completion
 * Structured lesson fields are used when present. Older lessons written as a
 * single markdown document are split into the same structure automatically.
 */
import { ReactNode, useMemo } from "react";
import { Clock, Gauge, Target, Lightbulb, AlertTriangle, Brain, ExternalLink, BookMarked, Sparkles } from "lucide-react";
import type { ExamQuestion, Lesson, NoteSection, PYQRecord } from "../data/types";
import type { TopicRef } from "../data/repository";
import { DiagramFigure, Inline, Markdown, PyqBadge } from "./ui";

export interface ChapterSection {
  id: string;
  title: string;
}

interface Derived {
  intro?: string;
  conceptSections: NoteSection[];
  noteSections: NoteSection[];
  examSections: NoteSection[];
  mistakeSections: NoteSection[];
  minutes: number;
  minutesEstimated: boolean;
}

/** Split a legacy markdown lesson into chapter parts. */
function deriveFromMarkdown(lesson: Lesson): Derived {
  const md = lesson.notesMarkdown || "";
  const parts: NoteSection[] = [];
  let current: NoteSection | null = null;
  for (const line of md.split("\n")) {
    if (line.startsWith("# ")) continue; // chapter title comes from the syllabus
    if (line.startsWith("## ")) {
      current = { title: line.slice(3).trim(), markdown: "" };
      parts.push(current);
    } else {
      if (!current) {
        current = { title: "", markdown: "" };
        parts.push(current);
      }
      current.markdown += line + "\n";
    }
  }
  const real = parts.filter((p) => p.markdown.trim() || p.title);
  const isExam = (t: string) => /exam|marks/i.test(t);
  const isMistake = (t: string) => /confusion|mistake|pitfall/i.test(t);
  const isConcept = (t: string, i: number) => i === 0 || /^(what|why|the problem)/i.test(t);
  const conceptSections: NoteSection[] = [];
  const noteSections: NoteSection[] = [];
  const examSections: NoteSection[] = [];
  const mistakeSections: NoteSection[] = [];
  real.forEach((p, i) => {
    if (isExam(p.title)) examSections.push(p);
    else if (isMistake(p.title)) mistakeSections.push(p);
    else if (isConcept(p.title, i) && noteSections.length === 0) conceptSections.push(p);
    else noteSections.push(p);
  });
  const words = md.split(/\s+/).length;
  return {
    conceptSections,
    noteSections,
    examSections,
    mistakeSections,
    minutes: Math.max(10, Math.round((words / 60 + lesson.quiz.length * 1.5) / 5) * 5),
    minutesEstimated: true,
  };
}

export function useChapter(lesson: Lesson | undefined, topicPyqs: PYQRecord[]) {
  return useMemo(() => {
    if (!lesson) return { derived: null, sections: [] as ChapterSection[] };
    const legacy = deriveFromMarkdown(lesson);
    const derived: Derived = {
      ...legacy,
      intro: lesson.intro,
      minutes: lesson.minutes ?? legacy.minutes,
      minutesEstimated: lesson.minutes === undefined,
      noteSections: [...(lesson.sections || []), ...legacy.noteSections],
    };
    const has = {
      concept: !!lesson.concept || legacy.conceptSections.length > 0,
      notes: derived.noteSections.length > 0 || !!lesson.definitions?.length,
      visual: !!lesson.diagrams?.length,
      example: !!lesson.example,
      exam: !!lesson.examQuestions?.length || legacy.examSections.length > 0 || lesson.pyqs.length > 0 || topicPyqs.length > 0,
      revision: !!lesson.revision || legacy.mistakeSections.length > 0,
    };
    const sections: ChapterSection[] = [{ id: "sec-intro", title: "Introduction" }];
    if (has.concept) sections.push({ id: "sec-concept", title: "Understand the concept" });
    if (has.notes) sections.push({ id: "sec-notes", title: "Detailed notes" });
    if (has.visual) sections.push({ id: "sec-visual", title: "Visual explanation" });
    if (has.example) sections.push({ id: "sec-example", title: "Real-world example" });
    if (has.exam) sections.push({ id: "sec-exam", title: "Exam preparation" });
    if (has.revision) sections.push({ id: "sec-revision", title: "Quick revision" });
    sections.push({ id: "sec-quiz", title: "Quiz & completion" });
    return { derived, sections };
  }, [lesson, topicPyqs]);
}

function Section({ id, n, title, children, icon }: { id: string; n: number; title: string; children: ReactNode; icon?: ReactNode }) {
  return (
    <section id={id} className="chapter-section">
      <h2 className="sec-title">
        <span className="sec-num">{n}</span>
        {title}
        {icon}
      </h2>
      {children}
    </section>
  );
}

function ExamQ({ q }: { q: ExamQuestion }) {
  return (
    <details className="exam-q">
      <summary>
        <span className="exam-q-text">
          <Inline text={q.question} />
        </span>
        {q.marks && <span className="marks">{q.marks} M</span>}
      </summary>
      <div className="exam-a">
        <Markdown text={q.answer} />
        {q.simplified && (
          <div className="simplified">
            <Sparkles size={15} />
            <div>
              <strong>In simple words:</strong> <Inline text={q.simplified} />
            </div>
          </div>
        )}
      </div>
    </details>
  );
}

export function PyqCard({ q, showTopic }: { q: { label: PYQRecord["label"]; question: string; marks?: number; session?: string; questionNo?: string; sources: PYQRecord["sources"]; answer?: string; simplified?: string; note?: string }; showTopic?: ReactNode }) {
  return (
    <article className="pyq-card">
      <div className="pyq-meta">
        <PyqBadge label={q.label} />
        {q.marks !== undefined && <span className="marks">{q.marks} marks</span>}
        {q.session && <span className="chip">{q.session}</span>}
        {q.questionNo && <span className="chip">{q.questionNo}</span>}
      </div>
      {showTopic}
      <p className="pyq-q">
        <Inline text={q.question} />
      </p>
      {q.sources.length > 0 && (
        <ul className="pyq-sources">
          {q.sources.map((s, i) => (
            <li key={i}>
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={13} /> {s.name}
                </a>
              ) : (
                s.name
              )}
            </li>
          ))}
        </ul>
      )}
      {q.note && <p className="pyq-note">{q.note}</p>}
      {q.answer ? (
        <details className="pyq-answer">
          <summary>Show answer</summary>
          <Markdown text={q.answer} />
          {q.simplified && (
            <div className="simplified">
              <Sparkles size={15} />
              <div>
                <strong>In simple words:</strong> <Inline text={q.simplified} />
              </div>
            </div>
          )}
        </details>
      ) : (
        <p className="muted small">Model answer not written yet — use the topic notes.</p>
      )}
    </article>
  );
}

export default function LessonRenderer({ lesson, topic, topicPyqs, footer }: { lesson: Lesson; topic: TopicRef; topicPyqs: PYQRecord[]; footer: ReactNode }) {
  const { derived, sections } = useChapter(lesson, topicPyqs);
  if (!derived) return null;
  const num = (id: string) => sections.findIndex((s) => s.id === id) + 1;
  const has = (id: string) => num(id) > 0;
  const kinds: { kind: ExamQuestion["kind"]; title: string }[] = [
    { kind: "definition", title: "Important definitions" },
    { kind: "short", title: "Short-answer questions" },
    { kind: "long", title: "Long-answer questions" },
    { kind: "diagram", title: "Diagram-based questions" },
  ];

  return (
    <article className="chapter">
      {/* 1. Introduction */}
      <Section id="sec-intro" n={1} title="Introduction">
        <div className="intro-meta">
          <span className="meta-pill">
            <Clock size={15} /> {derived.minutesEstimated ? "≈ " : ""}
            {derived.minutes} min{derived.minutesEstimated ? " (estimated)" : ""}
          </span>
          {lesson.difficulty && (
            <span className={`meta-pill diff-${lesson.difficulty.toLowerCase()}`}>
              <Gauge size={15} /> {lesson.difficulty}
            </span>
          )}
          <span className="meta-pill">
            <BookMarked size={15} /> {topic.unit.title}
          </span>
        </div>
        {derived.intro ? <Markdown text={derived.intro} className="lead" /> : null}
        {lesson.objectives && (
          <div className="objectives">
            <h3>
              <Target size={17} /> After this topic you will be able to
            </h3>
            <ul>
              {lesson.objectives.map((o, i) => (
                <li key={i}>
                  <Inline text={o} />
                </li>
              ))}
            </ul>
          </div>
        )}
      </Section>

      {/* 2. Concept */}
      {has("sec-concept") && (
        <Section id="sec-concept" n={num("sec-concept")} title="Understand the concept">
          {lesson.concept && (
            <div className="concept-grid">
              {(
                [
                  ["What it means", lesson.concept.what],
                  ["Why it is needed", lesson.concept.why],
                  ["How it works", lesson.concept.how],
                  ["Where it is used", lesson.concept.where],
                ] as const
              ).map(([h, body]) => (
                <div key={h} className="concept-card">
                  <h4>{h}</h4>
                  <Markdown text={body} />
                </div>
              ))}
            </div>
          )}
          {lesson.concept?.terminology && (
            <div className="term-list">
              <h3>Important terminology</h3>
              <dl>
                {lesson.concept.terminology.map((d) => (
                  <div key={d.term} className="term">
                    <dt>{d.term}</dt>
                    <dd>
                      <Inline text={d.definition} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
          {!lesson.concept &&
            derived.conceptSections.map((s, i) => (
              <div key={i} className="note-block">
                {s.title && <h3>{s.title}</h3>}
                <Markdown text={s.markdown} />
              </div>
            ))}
        </Section>
      )}

      {/* 3. Notes */}
      {has("sec-notes") && (
        <Section id="sec-notes" n={num("sec-notes")} title="Detailed notes">
          {lesson.definitions && (
            <div className="definitions">
              {lesson.definitions.map((d) => (
                <div key={d.term} className="definition">
                  <span className="def-term">{d.term}</span>
                  <span>
                    <Inline text={d.definition} />
                  </span>
                </div>
              ))}
            </div>
          )}
          {derived.noteSections.map((s, i) => (
            <div key={i} className="note-block">
              {s.title && <h3>{s.title}</h3>}
              <Markdown text={s.markdown} />
            </div>
          ))}
        </Section>
      )}

      {/* 4. Visuals */}
      {has("sec-visual") && (
        <Section id="sec-visual" n={num("sec-visual")} title="Visual explanation">
          <p className="muted small">Switch between the hand-drawn notebook style and the clean exam style. Tap a diagram to enlarge it.</p>
          {lesson.diagrams!.map((d) => (
            <DiagramFigure key={d.id} {...d} />
          ))}
        </Section>
      )}

      {/* 5. Example */}
      {has("sec-example") && (
        <Section id="sec-example" n={num("sec-example")} title="Real-world example" icon={<Lightbulb size={18} className="sec-icon" />}>
          <div className="example-card">
            <h3>{lesson.example!.title}</h3>
            <Markdown text={lesson.example!.markdown} />
          </div>
        </Section>
      )}

      {/* 6. Exam */}
      {has("sec-exam") && (
        <Section id="sec-exam" n={num("sec-exam")} title="Exam preparation">
          {kinds.map(({ kind, title }) => {
            const qs = (lesson.examQuestions || []).filter((q) => q.kind === kind);
            if (!qs.length) return null;
            return (
              <div key={kind} className="exam-group">
                <h3>{title}</h3>
                {qs.map((q, i) => (
                  <ExamQ key={i} q={q} />
                ))}
              </div>
            );
          })}
          {derived.examSections.map((s, i) => (
            <div key={i} className="note-block exam-note">
              <h3>{s.title}</h3>
              <Markdown text={s.markdown} />
            </div>
          ))}
          {topicPyqs.length > 0 && (
            <div className="exam-group">
              <h3>University PYQs on this topic</h3>
              {topicPyqs.map((q) => (
                <PyqCard key={q.id} q={q} />
              ))}
            </div>
          )}
          {lesson.pyqs.length > 0 && (
            <div className="exam-group">
              <h3>Expected & practice questions</h3>
              {lesson.pyqs.map((p, i) => (
                <PyqCard key={i} q={{ ...p, marks: p.marks ? parseInt(p.marks, 10) : undefined, sources: [] }} />
              ))}
            </div>
          )}
        </Section>
      )}

      {/* 7. Revision */}
      {has("sec-revision") && (
        <Section id="sec-revision" n={num("sec-revision")} title="Quick revision">
          {lesson.revision && (
            <div className="revision-grid">
              <div className="rev-card">
                <h4>
                  <Brain size={16} /> Important points
                </h4>
                <ul>
                  {lesson.revision.points.map((p, i) => (
                    <li key={i}>
                      <Inline text={p} />
                    </li>
                  ))}
                </ul>
              </div>
              {lesson.revision.keyTerms && (
                <div className="rev-card">
                  <h4>Key terms</h4>
                  <div className="chips">
                    {lesson.revision.keyTerms.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {lesson.revision.memoryTricks && (
                <div className="rev-card rev-trick">
                  <h4>
                    <Lightbulb size={16} /> Memory tricks
                  </h4>
                  <ul>
                    {lesson.revision.memoryTricks.map((p, i) => (
                      <li key={i}>
                        <Inline text={p} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {lesson.revision.commonMistakes && (
                <div className="rev-card rev-warn">
                  <h4>
                    <AlertTriangle size={16} /> Common mistakes
                  </h4>
                  <ul>
                    {lesson.revision.commonMistakes.map((p, i) => (
                      <li key={i}>
                        <Inline text={p} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          {lesson.revision?.summary && (
            <div className="summary-box">
              <strong>Summary:</strong> <Inline text={lesson.revision.summary} />
            </div>
          )}
          {derived.mistakeSections.map((s, i) => (
            <div key={i} className="rev-card rev-warn">
              <h4>
                <AlertTriangle size={16} /> {s.title}
              </h4>
              <Markdown text={s.markdown} />
            </div>
          ))}
        </Section>
      )}

      {/* 8. Quiz + completion */}
      <Section id="sec-quiz" n={sections.length} title="Quiz & completion">
        {footer}
      </Section>
    </article>
  );
}
