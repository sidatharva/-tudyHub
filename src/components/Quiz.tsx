/** Quiz runner — used for topic quizzes, unit tests and subject tests. */
import { useMemo, useState } from "react";
import { CheckCircle2, XCircle, RotateCcw, Eye } from "lucide-react";
import type { QuizQuestion } from "../data/types";
import { DiagramFigure, Inline } from "./ui";

export interface TaggedQuestion extends QuizQuestion {
  key: string; // unique within this quiz
  topicId: string;
  topicTitle?: string;
}

export interface QuizResult {
  correct: number;
  total: number;
  byTopic: Record<string, { correct: number; total: number }>;
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9+*/=<>-]/g, "");

function isAutoGraded(q: QuizQuestion) {
  return (q.type || "mcq") !== "short";
}

export default function Quiz({ questions, onFinish, title }: { questions: TaggedQuestion[]; onFinish: (r: QuizResult) => void; title?: string }) {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [selfMark, setSelfMark] = useState<Record<string, boolean>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = (q: TaggedQuestion): boolean | undefined => {
    const type = q.type || "mcq";
    if (type === "mcq" || type === "truefalse") return picked[q.key] === undefined ? undefined : picked[q.key] === q.correctIndex;
    if (type === "fill") {
      const t = typed[q.key];
      if (!t) return undefined;
      return (q.answers || []).some((a) => norm(a) === norm(t));
    }
    return selfMark[q.key];
  };

  const answeredAll = questions.every((q) => {
    const type = q.type || "mcq";
    if (type === "short") return selfMark[q.key] !== undefined;
    if (type === "fill") return !!typed[q.key]?.trim();
    return picked[q.key] !== undefined;
  });

  const result = useMemo<QuizResult>(() => {
    const byTopic: QuizResult["byTopic"] = {};
    let correct = 0;
    for (const q of questions) {
      const ok = isCorrect(q) === true;
      if (ok) correct++;
      const b = (byTopic[q.topicId] ||= { correct: 0, total: 0 });
      b.total++;
      if (ok) b.correct++;
    }
    return { correct, total: questions.length, byTopic };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questions, picked, typed, selfMark]);

  function submit() {
    setSubmitted(true);
    onFinish(result);
  }

  function retake() {
    setPicked({});
    setTyped({});
    setSelfMark({});
    setRevealed({});
    setSubmitted(false);
    setRound((r) => r + 1);
  }

  if (questions.length === 0) return <p className="muted">No quiz questions have been written for this yet.</p>;

  return (
    <div className="quiz" key={round}>
      {title && <h3 className="quiz-title">{title}</h3>}
      <ol className="quiz-list">
        {questions.map((q, n) => {
          const type = q.type || "mcq";
          const ok = submitted ? isCorrect(q) : undefined;
          const options = type === "truefalse" && !q.options ? ["True", "False"] : q.options || [];
          return (
            <li key={q.key} className={`quiz-q ${submitted ? (ok ? "is-right" : "is-wrong") : ""}`}>
              <div className="q-head">
                <span className="q-num">{n + 1}</span>
                <span className="q-type">{{ mcq: "MCQ", truefalse: "True / False", fill: "Fill in the blank", short: "Short answer" }[type]}</span>
                {q.topicTitle && <span className="q-topic">{q.topicTitle}</span>}
              </div>
              {q.diagram && <DiagramFigure id={q.diagram} />}
              <p className="q-prompt">
                <Inline text={q.prompt} />
              </p>
              {(type === "mcq" || type === "truefalse") && (
                <div className="q-options" role="radiogroup">
                  {options.map((opt, idx) => {
                    let cls = "option";
                    if (submitted) {
                      if (idx === q.correctIndex) cls += " correct";
                      else if (picked[q.key] === idx) cls += " incorrect";
                    } else if (picked[q.key] === idx) cls += " picked";
                    return (
                      <button key={idx} className={cls} role="radio" aria-checked={picked[q.key] === idx} disabled={submitted} onClick={() => setPicked((p) => ({ ...p, [q.key]: idx }))}>
                        <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
                        <span>
                          <Inline text={opt} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
              {type === "fill" && (
                <input
                  className="fill-input"
                  placeholder="Type your answer"
                  value={typed[q.key] || ""}
                  disabled={submitted}
                  onChange={(e) => setTyped((t) => ({ ...t, [q.key]: e.target.value }))}
                  aria-label="Your answer"
                />
              )}
              {type === "short" && (
                <div className="short-q">
                  <textarea rows={3} placeholder="Write your answer, then compare with the model answer" disabled={submitted} aria-label="Your answer" />
                  {!revealed[q.key] ? (
                    <button className="btn btn-ghost" onClick={() => setRevealed((r) => ({ ...r, [q.key]: true }))}>
                      <Eye size={15} /> Show model answer
                    </button>
                  ) : (
                    <div className="model-answer">
                      <strong>Model answer:</strong> <Inline text={q.modelAnswer || ""} />
                      {!submitted && (
                        <div className="self-mark">
                          <span>Did you get it?</span>
                          <button className={`btn btn-sm ${selfMark[q.key] === true ? "btn-primary" : "btn-ghost"}`} onClick={() => setSelfMark((s) => ({ ...s, [q.key]: true }))}>
                            Yes
                          </button>
                          <button className={`btn btn-sm ${selfMark[q.key] === false ? "btn-primary" : "btn-ghost"}`} onClick={() => setSelfMark((s) => ({ ...s, [q.key]: false }))}>
                            Not quite
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
              {submitted && (
                <div className="feedback">
                  {ok ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  <div>
                    {type === "fill" && !ok && (
                      <p>
                        <strong>Answer:</strong> {(q.answers || [])[0]}
                      </p>
                    )}
                    <p>
                      <Inline text={q.explanation} />
                    </p>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {!submitted ? (
        <div className="quiz-actions">
          <button className="btn btn-primary" disabled={!answeredAll} onClick={submit}>
            Submit answers
          </button>
          {!answeredAll && <span className="muted small">Answer every question to submit.</span>}
        </div>
      ) : (
        <div className="quiz-score">
          <div>
            <span className="score-num">
              {result.correct}/{result.total}
            </span>
            <span className="muted"> · {Math.round((result.correct / result.total) * 100)}%</span>
            {questions.some((q) => !isAutoGraded(q)) && <span className="muted small"> (short answers self-marked)</span>}
          </div>
          <button className="btn btn-ghost" onClick={retake}>
            <RotateCcw size={15} /> Retake
          </button>
        </div>
      )}
    </div>
  );
}
