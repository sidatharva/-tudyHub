/** Study Workspace: unit/topic navigator · chapter · contents panel. */
import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, ListTree, X, FilePlus2 } from "lucide-react";
import { findTopic, flatTopics } from "../data/repository";
import { navigate, useApp, useTrackOpen } from "../store/AppState";
import { latestTopicQuiz, statusOf, STATUS_LABEL, TopicStatus } from "../store/progress";
import LessonRenderer, { useChapter } from "./LessonRenderer";
import Quiz from "./Quiz";
import { EmptyState, unitStyle } from "./ui";

const STATUSES: TopicStatus[] = ["not-started", "in-progress", "completed", "needs-revision"];

export function StatusIcon({ status }: { status: TopicStatus }) {
  return <span className={`dot st-${status}`} aria-label={STATUS_LABEL[status]} title={STATUS_LABEL[status]} />;
}

export default function Workspace() {
  const { route, catalog, subject, progress, setStatus, recordQuiz } = useApp();
  const requested = route[1];
  const topicId = useMemo(() => {
    if (requested && findTopic(catalog, requested)) return requested;
    const ids = flatTopics(subject).map((t) => t.id);
    if (progress.lastTopicId && ids.includes(progress.lastTopicId)) return progress.lastTopicId;
    return ids[0];
  }, [requested, catalog, subject, progress.lastTopicId]);

  useEffect(() => {
    if (topicId && requested !== topicId) navigate(`learn/${topicId}`);
  }, [topicId, requested]);

  useTrackOpen(topicId);
  const [navOpen, setNavOpen] = useState(false);
  useEffect(() => setNavOpen(false), [topicId]);

  const topic = topicId ? findTopic(catalog, topicId) : null;
  const lesson = topicId ? catalog.lessons[topicId] : undefined;
  const topicPyqs = useMemo(() => catalog.pyqs.filter((p) => p.topicId === topicId), [catalog.pyqs, topicId]);
  const { sections } = useChapter(lesson, topicPyqs);
  const [openUnits, setOpenUnits] = useState<Record<string, boolean>>({});

  if (!topic) {
    return (
      <div className="page">
        <EmptyState icon={<FilePlus2 size={32} />} title="No syllabus loaded for this subject">
          <p>
            Add units and topics in <a href="#/settings">Settings → Content</a>, or switch subject from <a href="#/subjects">My Subjects</a>.
          </p>
        </EmptyState>
      </div>
    );
  }

  const all = flatTopics(topic.subject);
  const idx = all.findIndex((t) => t.id === topic.id);
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const status = statusOf(progress, topic.id);
  const lastQuiz = latestTopicQuiz(progress, topic.id);

  const nav = (
    <nav className="ws-nav" aria-label="Units and topics">
      <div className="ws-nav-head">
        <span>{topic.subject.name}</span>
        <button className="icon-btn only-mobile" onClick={() => setNavOpen(false)} aria-label="Close topics">
          <X size={18} />
        </button>
      </div>
      {topic.subject.units.map((u) => {
        const isOpen = openUnits[u.id] ?? u.id === topic.unit.id;
        const done = u.topics.filter((t) => statusOf(progress, t.id) === "completed").length;
        return (
          <div key={u.id} className="ws-unit" style={unitStyle(u)}>
            <button className="ws-unit-btn" onClick={() => setOpenUnits((o) => ({ ...o, [u.id]: !isOpen }))} aria-expanded={isOpen}>
              <ChevronDown size={16} className={isOpen ? "" : "rot"} />
              <span className="ws-unit-title">{u.title}</span>
              <span className="ws-unit-count">
                {done}/{u.topics.length}
              </span>
            </button>
            {isOpen && (
              <ul>
                {u.topics.map((t) => (
                  <li key={t.id}>
                    <a href={`#/learn/${t.id}`} className={`ws-topic ${t.id === topic.id ? "active" : ""} ${catalog.lessons[t.id] ? "" : "no-content"}`} aria-current={t.id === topic.id ? "page" : undefined}>
                      <StatusIcon status={statusOf(progress, t.id)} />
                      <span>{t.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </nav>
  );

  const footer = (
    <>
      {lesson && lesson.quiz.length > 0 && (
        <div className="card quiz-card">
          <div className="quiz-card-head">
            <h3>Topic quiz</h3>
            {lastQuiz && (
              <span className="muted small">
                Last score {lastQuiz.correct}/{lastQuiz.total}
              </span>
            )}
          </div>
          <Quiz
            key={topic.id}
            questions={lesson.quiz.map((q) => ({ ...q, key: q.id, topicId: topic.id }))}
            onFinish={(r) => recordQuiz({ scope: "topic", scopeId: topic.id, subjectId: topic.subject.id, correct: r.correct, total: r.total })}
          />
        </div>
      )}
      <div className="card status-card">
        <h3>How well do you know this topic?</h3>
        <div className="status-picker" role="radiogroup" aria-label="Topic status">
          {STATUSES.map((s) => (
            <button key={s} role="radio" aria-checked={status === s} className={`status-opt st-${s} ${status === s ? "on" : ""}`} onClick={() => setStatus(topic.id, s)}>
              <StatusIcon status={s} /> {STATUS_LABEL[s]}
            </button>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className={`workspace ${navOpen ? "nav-open" : ""}`}>
      {nav}
      {navOpen && <div className="scrim only-mobile" onClick={() => setNavOpen(false)} />}
      <div className="ws-main">
        <header className="topic-header" style={unitStyle(topic.unit)}>
          <button className="btn btn-ghost btn-sm only-mobile topics-toggle" onClick={() => setNavOpen(true)}>
            <ListTree size={16} /> Topics
          </button>
          <p className="eyebrow">
            {topic.subject.code} · {topic.unit.title} · Topic {topic.topicIndex + 1} of {topic.unit.topics.length}
          </p>
          <h1>{topic.title}</h1>
        </header>

        {lesson ? (
          <LessonRenderer lesson={lesson} topic={topic} topicPyqs={topicPyqs} footer={footer} />
        ) : (
          <>
            <EmptyState title="This lesson hasn't been written yet">
              <p>The topic is in your syllabus, but no notes exist for it. Add them by editing the content data or in Settings → Content → Lesson editor.</p>
            </EmptyState>
            {footer}
          </>
        )}

        <div className="pager">
          {prev ? (
            <a className="pager-btn" href={`#/learn/${prev.id}`}>
              <ChevronLeft size={18} />
              <span>
                <small>Previous</small>
                {prev.title}
              </span>
            </a>
          ) : (
            <span />
          )}
          {next ? (
            <a className="pager-btn next" href={`#/learn/${next.id}`}>
              <span>
                <small>Next</small>
                {next.title}
              </span>
              <ChevronRight size={18} />
            </a>
          ) : (
            <span />
          )}
        </div>
      </div>

      <aside className="ws-toc" aria-label="On this page">
        <p className="toc-head">On this page</p>
        <ol>
          {sections.map((s) => (
            <li key={s.id}>
              <button className="link-btn" onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth", block: "start" })}>
                {s.title}
              </button>
            </li>
          ))}
        </ol>
        <div className="toc-status">
          <p className="toc-head">Status</p>
          <span className={`status-badge st-${status}`}>{STATUS_LABEL[status]}</span>
          {lastQuiz && (
            <p className="muted small">
              Quiz: {lastQuiz.correct}/{lastQuiz.total}
            </p>
          )}
          {topicPyqs.length > 0 && <p className="muted small">{topicPyqs.length} university PYQ(s) linked</p>}
        </div>
      </aside>

      <div className="mobile-pager only-mobile">
        <button className="icon-btn" disabled={!prev} onClick={() => prev && navigate(`learn/${prev.id}`)} aria-label="Previous topic">
          <ChevronLeft size={20} />
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setNavOpen(true)}>
          <ListTree size={16} /> {idx + 1} / {all.length}
        </button>
        <button className="icon-btn" disabled={!next} onClick={() => next && navigate(`learn/${next.id}`)} aria-label="Next topic">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
