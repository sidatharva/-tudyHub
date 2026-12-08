import { useState } from "react";
import { findTopic, flatTopics } from "../data/repository";
import { subjectStats, useApp } from "../store/AppState";
import { isWeak, latestTopicScore, statusOf, STATUS_LABEL, TopicStatus } from "../store/progress";
import { Ring, unitStyle } from "./ui";

const ORDER: TopicStatus[] = ["completed", "in-progress", "needs-revision", "not-started"];

export default function Analytics() {
  const { catalog, subject, progress } = useApp();
  const st = subjectStats(subject, progress);
  const [tableView, setTableView] = useState(false);
  const topics = flatTopics(subject);
  const weak = topics.filter((t) => isWeak(progress, t.id));
  const unitsDone = subject.units.filter((u) => u.topics.length && u.topics.every((t) => statusOf(progress, t.id) === "completed")).length;

  // activity over the last 14 days
  const DAY = 86400000;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Array.from({ length: 14 }, (_, i) => {
    const start = today.getTime() - (13 - i) * DAY;
    const n = progress.activity.filter((a) => a.subjectId === subject.id && a.at >= start && a.at < start + DAY).length;
    return { start, n };
  });
  const maxN = Math.max(1, ...days.map((d) => d.n));
  const quizzes = progress.quizHistory.filter((q) => q.subjectId === subject.id).slice(-12).reverse();
  const scopeName = (scope: string, id: string) => (scope === "topic" ? findTopic(catalog, id)?.title || id : scope === "unit" ? `Unit test · ${subject.units.find((u) => u.id === id)?.title}` : "Full subject test");

  return (
    <div className="page">
      <header className="page-head">
        <h1>Progress Analytics</h1>
        <p className="muted">{subject.name} — everything below is calculated from your own activity in this browser.</p>
      </header>

      <div className="analytics-top">
        <div className="card center">
          <Ring value={st.percent} size={120} stroke={10}>
            <strong>{st.percent}%</strong>
            <span>complete</span>
          </Ring>
        </div>
        <div className="card kv">
          <div>
            <span>Completed topics</span>
            <strong>{st.completed}</strong>
          </div>
          <div>
            <span>Remaining topics</span>
            <strong>{st.total - st.completed}</strong>
          </div>
          <div>
            <span>Needs revision</span>
            <strong>{st.needsRevision}</strong>
          </div>
          <div>
            <span>Completed units</span>
            <strong>
              {unitsDone}/{subject.units.length}
            </strong>
          </div>
          <div>
            <span>Quiz attempts</span>
            <strong>{progress.quizHistory.filter((q) => q.subjectId === subject.id).length}</strong>
          </div>
          <div>
            <span>Last studied</span>
            <strong className="small-strong">{progress.lastTopicId ? findTopic(catalog, progress.lastTopicId)?.title || "—" : "—"}</strong>
          </div>
        </div>
      </div>

      <section className="card">
        <div className="card-head">
          <h2>Topic status by unit</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => setTableView((v) => !v)}>
            {tableView ? "Show chart" : "Show table"}
          </button>
        </div>
        <div className="legend">
          {ORDER.map((s) => (
            <span key={s}>
              <i className={`sw st-${s}`} /> {STATUS_LABEL[s]}
            </span>
          ))}
        </div>
        {tableView ? (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Unit</th>
                  {ORDER.map((s) => (
                    <th key={s}>{STATUS_LABEL[s]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {subject.units.map((u) => (
                  <tr key={u.id}>
                    <td>{u.title}</td>
                    {ORDER.map((s) => (
                      <td key={s}>{u.topics.filter((t) => statusOf(progress, t.id) === s).length}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <ul className="stack-bars">
            {subject.units.map((u) => (
              <li key={u.id} style={unitStyle(u)}>
                <span className="stack-label">{u.title}</span>
                <div className="stack">
                  {ORDER.map((s) => {
                    const n = u.topics.filter((t) => statusOf(progress, t.id) === s).length;
                    if (!n) return null;
                    return (
                      <div key={s} className={`seg st-${s}`} style={{ flexGrow: n }} title={`${STATUS_LABEL[s]}: ${n} of ${u.topics.length}`}>
                        {n}
                      </div>
                    );
                  })}
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="dash-grid two">
        <section className="card">
          <h2>Study activity · last 14 days</h2>
          <div className="spark" role="img" aria-label="Study actions per day for the last 14 days">
            {days.map((d) => (
              <div key={d.start} className="spark-col" title={`${new Date(d.start).toLocaleDateString(undefined, { day: "numeric", month: "short" })}: ${d.n} action(s)`}>
                <div className="spark-bar" style={{ height: `${(d.n / maxN) * 100}%` }} />
                <span>{new Date(d.start).getDate()}</span>
              </div>
            ))}
          </div>
          <p className="muted small">Counts topic opens, status changes and quiz submissions.</p>
        </section>

        <section className="card">
          <h2>Weak areas</h2>
          {weak.length === 0 ? (
            <p className="muted small">None right now.</p>
          ) : (
            <ul className="mini-list">
              {weak.map((t) => {
                const s = latestTopicScore(progress, t.id);
                return (
                  <li key={t.id}>
                    <a href={`#/learn/${t.id}`}>{t.title}</a>
                    <span className="score-pill low">{s ? `${s.correct}/${s.total}` : "marked"}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>

      <section className="card">
        <h2>Quiz & test history</h2>
        {quizzes.length === 0 ? (
          <p className="muted small">No attempts yet.</p>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Quiz</th>
                  <th>Score</th>
                  <th>%</th>
                  <th>When</th>
                </tr>
              </thead>
              <tbody>
                {quizzes.map((q, i) => (
                  <tr key={i}>
                    <td>{scopeName(q.scope, q.scopeId)}</td>
                    <td>
                      {q.correct}/{q.total}
                    </td>
                    <td className={q.correct / q.total < 0.6 ? "low" : ""}>{Math.round((q.correct / q.total) * 100)}%</td>
                    <td>{new Date(q.at).toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
