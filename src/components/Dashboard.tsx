import { ArrowRight, BookOpen, CheckCircle2, Clock, Flame, Layers, ListChecks, RefreshCcw, Target, TrendingDown, PlayCircle } from "lucide-react";
import type { Subject } from "../data/types";
import { findTopic, flatTopics } from "../data/repository";
import { navigate, subjectStats, useApp } from "../store/AppState";
import { isWeak, statusOf } from "../store/progress";
import { Bar, EmptyState, Ring, timeAgo, unitStyle } from "./ui";

export function SubjectCard({ s }: { s: Subject }) {
  const { progress, setSubject, subject: current } = useApp();
  const st = subjectStats(s, progress);
  const loaded = s.units.length > 0;
  const go = () => {
    setSubject(s.id);
    navigate(loaded ? "learn" : "settings/content");
  };
  return (
    <article className={`subject-card ${s.id === current.id ? "is-current" : ""}`}>
      <div className="subject-card-top">
        <span className="code">{s.code}</span>
        {s.id === current.id && <span className="chip chip-accent">Current</span>}
        {s.status === "completed" && <span className="chip">Completed</span>}
      </div>
      <h3>{s.name}</h3>
      <p className="muted small">{s.category || "Subject"}</p>
      {loaded ? (
        <>
          <div className="subject-nums">
            <span>
              <strong>{s.units.length}</strong> units
            </span>
            <span>
              <strong>{st.total}</strong> topics
            </span>
            <span>
              <strong>{st.percent}%</strong> done
            </span>
          </div>
          <Bar value={st.percent} label={`${s.name} completion`} />
          <p className="muted small">Last studied: {timeAgo(st.lastStudied)}</p>
        </>
      ) : (
        <p className="muted small not-loaded">Syllabus not loaded yet</p>
      )}
      <button className="btn btn-ghost btn-block" onClick={go}>
        {loaded ? (st.lastStudied ? "Continue" : "Start") : "Add syllabus"} <ArrowRight size={16} />
      </button>
    </article>
  );
}

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

export default function Dashboard() {
  const { catalog, subject, progress } = useApp();
  const st = subjectStats(subject, progress);
  const topics = flatTopics(subject);
  const lastRef = progress.lastTopicId ? findTopic(catalog, progress.lastTopicId) : null;
  const nextUp = topics.find((t) => statusOf(progress, t.id) !== "completed" && t.id !== lastRef?.id);
  const loadedSubjects = catalog.subjects.filter((s) => s.units.length > 0);
  const completedSubjects = catalog.subjects.filter((s) => s.status === "completed" || (s.units.length > 0 && subjectStats(s, progress).percent === 100));

  const recentDone = progress.activity
    .filter((a) => a.type === "status" && a.detail === "completed" && a.topicId)
    .reverse()
    .filter((a, i, arr) => arr.findIndex((b) => b.topicId === a.topicId) === i)
    .slice(0, 5);
  const weak = topics.filter((t) => isWeak(progress, t.id));
  const recentQuizzes = progress.quizHistory.filter((q) => q.subjectId === subject.id).slice(-5).reverse();
  const recentOpened = progress.activity
    .filter((a) => a.type === "opened" && a.topicId)
    .reverse()
    .filter((a, i, arr) => arr.findIndex((b) => b.topicId === a.topicId) === i)
    .slice(0, 5);

  // Revision suggestions: weak topics first, then completed topics not opened for 5+ days.
  const FIVE_DAYS = 5 * 86400000;
  const stale = topics.filter((t) => statusOf(progress, t.id) === "completed" && Date.now() - (progress.lastStudied[t.id] || 0) > FIVE_DAYS);
  const suggestions = [...weak, ...stale.filter((t) => !weak.includes(t))].slice(0, 5);

  const avgQuiz = (() => {
    const qs = progress.quizHistory.filter((q) => q.subjectId === subject.id && q.total > 0);
    if (!qs.length) return null;
    return Math.round((qs.reduce((a, q) => a + q.correct / q.total, 0) / qs.length) * 100);
  })();

  const title = (id?: string) => (id ? findTopic(catalog, id)?.title || id : "");

  return (
    <div className="page dashboard">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{subject.semester || subject.university}</p>
          <h1>{greeting()} 👋</h1>
          <p className="hero-sub">
            You're studying <strong>{subject.name}</strong> <span className="code">{subject.code}</span>
          </p>
          <div className="hero-actions">
            {lastRef ? (
              <button className="btn btn-primary" onClick={() => navigate(`learn/${lastRef.id}`)}>
                <PlayCircle size={18} /> Continue: {lastRef.title.length > 42 ? lastRef.title.slice(0, 40) + "…" : lastRef.title}
              </button>
            ) : (
              topics[0] && (
                <button className="btn btn-primary" onClick={() => navigate(`learn/${topics[0].id}`)}>
                  <PlayCircle size={18} /> Start with {topics[0].title}
                </button>
              )
            )}
            <button className="btn btn-ghost" onClick={() => navigate("pyq")}>
              PYQ Library
            </button>
          </div>
        </div>
        <div className="hero-ring">
          <Ring value={st.percent} size={132} stroke={11}>
            <strong>{st.percent}%</strong>
            <span>prepared</span>
          </Ring>
          <p className="muted small">
            {st.completed} of {st.total} topics completed
          </p>
        </div>
      </section>

      <section className="stat-grid" aria-label="Overview">
        <div className="stat">
          <Layers size={18} />
          <span className="stat-num">{subject.units.length}</span>
          <span className="stat-label">Units</span>
        </div>
        <div className="stat">
          <BookOpen size={18} />
          <span className="stat-num">{st.total}</span>
          <span className="stat-label">Topics</span>
        </div>
        <div className="stat">
          <CheckCircle2 size={18} />
          <span className="stat-num">{st.completed}</span>
          <span className="stat-label">Completed</span>
        </div>
        <div className="stat">
          <Clock size={18} />
          <span className="stat-num">{st.total - st.completed}</span>
          <span className="stat-label">Remaining</span>
        </div>
        <div className="stat">
          <RefreshCcw size={18} />
          <span className="stat-num">{st.needsRevision}</span>
          <span className="stat-label">Need revision</span>
        </div>
        <div className="stat">
          <Target size={18} />
          <span className="stat-num">
            {completedSubjects.length}/{catalog.subjects.length}
          </span>
          <span className="stat-label">Subjects done</span>
        </div>
      </section>

      <div className="dash-grid">
        <section className="card">
          <div className="card-head">
            <h2>Unit progress</h2>
            <a href="#/analytics" className="link">
              Analytics <ArrowRight size={14} />
            </a>
          </div>
          {subject.units.length === 0 && <p className="muted">No units loaded for this subject.</p>}
          <ul className="unit-progress">
            {subject.units.map((u) => {
              const done = u.topics.filter((t) => statusOf(progress, t.id) === "completed").length;
              const pct = u.topics.length ? (done / u.topics.length) * 100 : 0;
              return (
                <li key={u.id} style={unitStyle(u)}>
                  <a href={`#/learn/${u.topics[0]?.id || ""}`} className="unit-row">
                    <span className="unit-swatch" />
                    <span className="unit-name">{u.title}</span>
                    <span className="unit-count">
                      {done}/{u.topics.length}
                    </span>
                  </a>
                  <Bar value={pct} color="var(--uc)" label={`${u.title} progress`} />
                </li>
              );
            })}
          </ul>
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Continue learning</h2>
          </div>
          {lastRef && (
            <a className="continue-item" href={`#/learn/${lastRef.id}`} style={unitStyle(lastRef.unit)}>
              <span className="unit-swatch" />
              <span>
                <small>Last opened · {timeAgo(progress.lastStudied[lastRef.id])}</small>
                {lastRef.title}
              </span>
              <ArrowRight size={16} />
            </a>
          )}
          {nextUp && (
            <a className="continue-item" href={`#/learn/${nextUp.id}`} style={unitStyle(nextUp.unit)}>
              <span className="unit-swatch" />
              <span>
                <small>Up next · {nextUp.unit.title}</small>
                {nextUp.title}
              </span>
              <ArrowRight size={16} />
            </a>
          )}
          <h3 className="sub-head">Recently studied</h3>
          {recentOpened.length === 0 ? (
            <p className="muted small">Topics you open will appear here.</p>
          ) : (
            <ul className="mini-list">
              {recentOpened.map((a) => (
                <li key={a.topicId}>
                  <a href={`#/learn/${a.topicId}`}>{title(a.topicId)}</a>
                  <span className="muted small">{timeAgo(a.at)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Revision suggestions</h2>
            <a href="#/revision" className="link">
              Revision Centre <ArrowRight size={14} />
            </a>
          </div>
          {suggestions.length === 0 ? (
            <p className="muted small">Nothing due. Weak topics (quiz under 60% or marked "needs revision") and completed topics you haven't opened for 5+ days show up here.</p>
          ) : (
            <ul className="mini-list">
              {suggestions.map((t) => (
                <li key={t.id}>
                  <a href={`#/learn/${t.id}`}>{t.title}</a>
                  <span className={`chip ${isWeak(progress, t.id) ? "chip-warn" : ""}`}>{isWeak(progress, t.id) ? "Weak" : "Due"}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="card">
          <div className="card-head">
            <h2>Learning activity</h2>
            {avgQuiz !== null && <span className="chip">Avg quiz {avgQuiz}%</span>}
          </div>
          <h3 className="sub-head">
            <ListChecks size={15} /> Recent quizzes
          </h3>
          {recentQuizzes.length === 0 ? (
            <p className="muted small">No quizzes taken yet.</p>
          ) : (
            <ul className="mini-list">
              {recentQuizzes.map((q, i) => (
                <li key={i}>
                  <span>{q.scope === "topic" ? title(q.scopeId) : q.scope === "unit" ? `Unit test · ${subject.units.find((u) => u.id === q.scopeId)?.title || q.scopeId}` : "Full subject test"}</span>
                  <span className={`score-pill ${q.correct / q.total < 0.6 ? "low" : ""}`}>
                    {q.correct}/{q.total}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <h3 className="sub-head">
            <CheckCircle2 size={15} /> Recently completed
          </h3>
          {recentDone.length === 0 ? (
            <p className="muted small">Mark topics as completed at the end of each lesson.</p>
          ) : (
            <ul className="mini-list">
              {recentDone.map((a) => (
                <li key={a.topicId}>
                  <a href={`#/learn/${a.topicId}`}>{title(a.topicId)}</a>
                  <span className="muted small">{timeAgo(a.at)}</span>
                </li>
              ))}
            </ul>
          )}
          {weak.length > 0 && (
            <>
              <h3 className="sub-head">
                <TrendingDown size={15} /> Weak topics
              </h3>
              <div className="chips">
                {weak.slice(0, 8).map((t) => (
                  <a key={t.id} className="chip chip-warn" href={`#/learn/${t.id}`}>
                    {t.title}
                  </a>
                ))}
              </div>
            </>
          )}
        </section>
      </div>

      <section>
        <div className="section-head">
          <h2>
            <Flame size={18} /> My subjects
          </h2>
          <a href="#/subjects" className="link">
            Manage <ArrowRight size={14} />
          </a>
        </div>
        {loadedSubjects.length === 0 && <EmptyState title="No subjects loaded" />}
        <div className="subject-grid">
          {catalog.subjects.map((s) => (
            <SubjectCard key={s.id} s={s} />
          ))}
        </div>
      </section>
    </div>
  );
}

/** My Subjects page. */
export function Subjects() {
  const { catalog, progress } = useApp();
  const semesters = [...new Set(catalog.subjects.map((s) => s.semester || "Other"))];
  return (
    <div className="page">
      <header className="page-head">
        <h1>My Subjects</h1>
        <p className="muted">Each subject keeps its own notes, PYQs and progress. Switching subjects never deletes history.</p>
      </header>
      {semesters.map((sem) => {
        const list = catalog.subjects.filter((s) => (s.semester || "Other") === sem);
        const done = list.filter((s) => s.units.length && subjectStats(s, progress).percent === 100).length;
        return (
          <section key={sem}>
            <div className="section-head">
              <h2>{sem}</h2>
              <span className="muted small">
                {done}/{list.length} complete
              </span>
            </div>
            <div className="subject-grid">
              {list.map((s) => (
                <SubjectCard key={s.id} s={s} />
              ))}
            </div>
          </section>
        );
      })}
      <div className="card add-subject">
        <h3>Add a subject or a new semester</h3>
        <p className="muted small">Paste the official syllabus and the units and topics are created for you.</p>
        <a className="btn btn-primary" href="#/settings/content">
          Open content manager
        </a>
      </div>
    </div>
  );
}
