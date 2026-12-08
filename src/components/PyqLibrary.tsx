import { useMemo, useState } from "react";
import { Search, Info, FilterX } from "lucide-react";
import { libraryQuestions } from "../data/repository";
import type { PYQLabel } from "../data/types";
import { useApp } from "../store/AppState";
import { PyqCard } from "./LessonRenderer";
import { EmptyState } from "./ui";

const LABELS: PYQLabel[] = ["VERIFIED PYQ", "REPEATED PYQ", "EXPECTED QUESTION", "PRACTICE QUESTION"];

export default function PyqLibrary() {
  const { catalog, subject } = useApp();
  const all = useMemo(() => libraryQuestions(catalog), [catalog]);
  const [subjectId, setSubjectId] = useState(subject.id);
  const [unitId, setUnitId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [year, setYear] = useState("");
  const [marks, setMarks] = useState("");
  const [label, setLabel] = useState<"" | PYQLabel | "UNIVERSITY">("");
  const [answered, setAnswered] = useState(false);
  const [q, setQ] = useState("");

  const subj = catalog.subjects.find((s) => s.id === subjectId);
  const units = subj?.units || [];
  const topics = (unitId ? units.filter((u) => u.id === unitId) : units).flatMap((u) => u.topics);
  const inSubject = all.filter((x) => x.subjectId === subjectId);
  const years = [...new Set(inSubject.map((x) => x.year).filter(Boolean))].sort().reverse() as number[];
  const marksList = [...new Set(inSubject.map((x) => x.marks).filter((m) => m !== undefined))].sort((a, b) => a! - b!) as number[];
  const topicTitle = (id?: string) => units.flatMap((u) => u.topics).find((t) => t.id === id)?.title;
  const unitTitle = (id: string) => units.find((u) => u.id === id)?.title || id;

  const filtered = inSubject.filter(
    (x) =>
      (!unitId || x.unitId === unitId) &&
      (!topicId || x.topicId === topicId) &&
      (!year || x.year === +year) &&
      (!marks || x.marks === +marks) &&
      (!label || (label === "UNIVERSITY" ? x.label === "VERIFIED PYQ" || x.label === "REPEATED PYQ" : x.label === label)) &&
      (!answered || !!x.answer) &&
      (!q || x.question.toLowerCase().includes(q.toLowerCase()))
  );
  // University questions first, then repeated before verified, newest first.
  const rank: Record<PYQLabel, number> = { "REPEATED PYQ": 0, "VERIFIED PYQ": 1, "EXPECTED QUESTION": 2, "PRACTICE QUESTION": 3 };
  filtered.sort((a, b) => rank[a.label] - rank[b.label] || (b.year || 0) - (a.year || 0));

  const counts = LABELS.map((l) => [l, inSubject.filter((x) => x.label === l).length] as const);
  const reset = () => {
    setUnitId("");
    setTopicId("");
    setYear("");
    setMarks("");
    setLabel("");
    setAnswered(false);
    setQ("");
  };

  return (
    <div className="page">
      <header className="page-head">
        <h1>PYQ Library</h1>
        <p className="muted">Previous-year university questions, expected questions and practice questions, all in one place. Every item carries a label.</p>
      </header>

      <div className="callout">
        <Info size={18} />
        <div>
          <p>
            <strong>Verified</strong> means the question was read in a real question paper. The paper is linked under the question. <strong>Repeated</strong> means it appeared in two or more papers.{" "}
            <strong>Expected</strong> and <strong>Practice</strong> questions were written for study. They are not past-paper questions.
          </p>
          {subjectId === "ads" && (
            <p>
              No PCC-252-CSC (2024 course) paper was available online when this library was built (Dec 2026). The university questions here come from SPPU papers for{" "}
              <strong>210252 Data Structures and Algorithms (2019 pattern)</strong>. That is the predecessor subject, and its units overlap with ADS. Heap and heap sort aren't in that syllabus, so they have no university questions.
            </p>
          )}
          {subjectId === "dbms" && (
            <p>
              PCC-251-CSC is new (effective 2026-27), so it has no papers yet. The university questions here come from SPPU papers for{" "}
              <strong>310241 Database Management Systems (2019 pattern, TE Computer)</strong>: end-sem Nov/Dec 2024, May/Jun 2025 and Nov/Dec 2025, and in-sem Aug 2025. Units I–II are covered only by the in-sem paper.
            </p>
          )}
        </div>
      </div>

      <div className="label-counts">
        {counts.map(([l, n]) => (
          <button key={l} className={`count-chip ${label === l ? "on" : ""}`} onClick={() => setLabel(label === l ? "" : l)}>
            <span className={`badge badge-${l.split(" ")[0].toLowerCase()}`}>{l}</span> <strong>{n}</strong>
          </button>
        ))}
      </div>

      <div className="filters">
        <label className="search">
          <Search size={16} />
          <input placeholder="Search questions…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search questions" />
        </label>
        <select value={subjectId} onChange={(e) => (setSubjectId(e.target.value), setUnitId(""), setTopicId(""))} aria-label="Subject">
          {catalog.subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
        <select value={unitId} onChange={(e) => (setUnitId(e.target.value), setTopicId(""))} aria-label="Unit">
          <option value="">All units</option>
          {units.map((u) => (
            <option key={u.id} value={u.id}>
              {u.title}
            </option>
          ))}
        </select>
        <select value={topicId} onChange={(e) => setTopicId(e.target.value)} aria-label="Topic">
          <option value="">All topics</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)} aria-label="Year">
          <option value="">Any year</option>
          {years.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
        <select value={marks} onChange={(e) => setMarks(e.target.value)} aria-label="Marks">
          <option value="">Any marks</option>
          {marksList.map((m) => (
            <option key={m} value={m}>
              {m} marks
            </option>
          ))}
        </select>
        <select value={label} onChange={(e) => setLabel(e.target.value as PYQLabel)} aria-label="Verification status">
          <option value="">All types</option>
          <option value="UNIVERSITY">University PYQs only</option>
          {LABELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        <label className="check">
          <input type="checkbox" checked={answered} onChange={(e) => setAnswered(e.target.checked)} /> With answers
        </label>
        <button className="btn btn-ghost btn-sm" onClick={reset}>
          <FilterX size={15} /> Reset
        </button>
      </div>

      <p className="muted small">{filtered.length} question(s)</p>
      {filtered.length === 0 && <EmptyState title="No questions match these filters" />}
      <div className="pyq-list">
        {filtered.map((x) => (
          <PyqCard
            key={x.key}
            q={x}
            showTopic={
              <p className="pyq-topic">
                {subj?.name} · {unitTitle(x.unitId)}
                {x.topicId && (
                  <>
                    {" · "}
                    <a href={`#/learn/${x.topicId}`}>{topicTitle(x.topicId)}</a>
                  </>
                )}
              </p>
            }
          />
        ))}
      </div>
    </div>
  );
}
