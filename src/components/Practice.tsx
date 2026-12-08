/** Practice Centre (topic quizzes, unit tests, subject test). */
import { useMemo } from "react";
import { ArrowLeft, ClipboardCheck, GraduationCap } from "lucide-react";
import { flatTopics } from "../data/repository";
import type { Lesson, Subject } from "../data/types";
import { navigate, useApp } from "../store/AppState";
import { latestTopicQuiz, statusOf } from "../store/progress";
import Quiz, { TaggedQuestion } from "./Quiz";
import { StatusBadge, timeAgo, unitStyle } from "./ui";

function questionsFor(subject: Subject, lessons: Record<string, Lesson>, unitId?: string): TaggedQuestion[] {
  return flatTopics(subject)
    .filter((t) => !unitId || t.unit.id === unitId)
    .flatMap((t) => (lessons[t.id]?.quiz || []).map((q) => ({ ...q, key: `${t.id}:${q.id}`, topicId: t.id, topicTitle: t.title })));
}

export function Practice() {
  const { route, catalog, subject, progress, recordQuiz } = useApp();
  const [, scope, scopeId] = route;
  const unitBest = (unitId: string) => progress.quizHistory.filter((q) => q.scope === "unit" && q.scopeId === unitId).slice(-1)[0];
  const subjectLast = progress.quizHistory.filter((q) => q.scope === "subject" && q.scopeId === subject.id).slice(-1)[0];

  const runner = useMemo(() => {
    if (scope === "unit" && scopeId) {
      const unit = subject.units.find((u) => u.id === scopeId);
      if (!unit) return null;
      return { title: `Unit test — ${unit.title}`, qs: questionsFor(subject, catalog.lessons, unit.id), scope: "unit" as const, id: unit.id };
    }
    if (scope === "subject") {
      // one question per topic keeps a full-subject test a manageable length
      const per = new Map<string, TaggedQuestion>();
      questionsFor(subject, catalog.lessons).forEach((q) => !per.has(q.topicId) && per.set(q.topicId, q));
      return { title: `Full subject test — ${subject.name}`, qs: [...per.values()], scope: "subject" as const, id: subject.id };
    }
    return null;
  }, [scope, scopeId, subject, catalog.lessons]);

  if (runner) {
    return (
      <div className="page narrow">
        <button className="btn btn-ghost btn-sm" onClick={() => navigate("practice")}>
          <ArrowLeft size={16} /> Practice Centre
        </button>
        <h1>{runner.title}</h1>
        <p className="muted">{runner.qs.length} questions · your score updates weak-topic tracking for each topic.</p>
        <div className="card">
          <Quiz
            questions={runner.qs}
            onFinish={(r) => recordQuiz({ scope: runner.scope, scopeId: runner.id, subjectId: subject.id, correct: r.correct, total: r.total, byTopic: r.byTopic })}
          />
        </div>
      </div>
    );
  }

  const topics = flatTopics(subject);
  return (
    <div className="page">
      <header className="page-head">
        <h1>Practice Centre</h1>
        <p className="muted">Unit-wise tests, a full subject test, and every topic quiz for {subject.name}. You can retake any of them.</p>
      </header>
      <div className="practice-grid">
        <div className="card practice-hero">
          <GraduationCap size={22} />
          <h2>Full subject test</h2>
          <p className="muted small">One question from every topic.{subjectLast ? ` Last: ${subjectLast.correct}/${subjectLast.total} · ${timeAgo(subjectLast.at)}` : ""}</p>
          <button className="btn btn-primary" onClick={() => navigate(`practice/subject/${subject.id}`)}>
            Start test
          </button>
        </div>
        {subject.units.map((u) => {
          const last = unitBest(u.id);
          const n = questionsFor(subject, catalog.lessons, u.id).length;
          return (
            <div key={u.id} className="card unit-test" style={unitStyle(u)}>
              <span className="unit-swatch" />
              <h3>{u.title}</h3>
              <p className="muted small">
                {n} questions{last ? ` · last ${last.correct}/${last.total}` : ""}
              </p>
              <button className="btn btn-ghost btn-sm" disabled={!n} onClick={() => navigate(`practice/unit/${u.id}`)}>
                <ClipboardCheck size={15} /> Unit test
              </button>
            </div>
          );
        })}
      </div>

      <h2 className="section-title">Topic quizzes</h2>
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Questions</th>
              <th>Last score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {topics.map((t) => {
              const last = latestTopicQuiz(progress, t.id);
              return (
                <tr key={t.id}>
                  <td>
                    <a href={`#/learn/${t.id}`}>{t.title}</a>
                  </td>
                  <td>{catalog.lessons[t.id]?.quiz.length || 0}</td>
                  <td className={last && last.correct / last.total < 0.6 ? "low" : ""}>{last ? `${last.correct}/${last.total}` : "—"}</td>
                  <td>
                    <StatusBadge status={statusOf(progress, t.id)} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
