/** Small shared UI pieces: markdown, diagram figure, badges, progress. */
import React, { Fragment, ReactNode, useEffect, useState } from "react";
import { Maximize2, X, PenLine, FileText } from "lucide-react";
import { DIAGRAMS, DiagramVariant } from "./diagrams";
import type { PYQLabel } from "../data/types";
import { STATUS_LABEL, TopicStatus } from "../store/progress";

// ───────────── Markdown (safe: builds React elements, no innerHTML) ─────────────

function inline(s: string, keyBase = ""): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*(.+?)\*\*|`([^`]+)`|\*(?!\s)(.+?)\*)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(s.slice(last, m.index));
    if (m[2] !== undefined) out.push(<strong key={keyBase + k++}>{inline(m[2], keyBase + k + "b")}</strong>);
    else if (m[3] !== undefined) out.push(<code key={keyBase + k++}>{m[3]}</code>);
    else if (m[4] !== undefined) out.push(<em key={keyBase + k++}>{m[4]}</em>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(s.slice(last));
  return out;
}

export function Inline({ text }: { text: string }) {
  return <>{inline(text)}</>;
}

const DIAGRAM_LINE = /^\[\[diagram:([\w-]+)(?:\|(.+))?\]\]$/;

export function Markdown({ text, className }: { text: string; className?: string }) {
  const lines = text.replace(/\r/g, "").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;
  while (i < lines.length) {
    const line = lines[i];
    const t = line.trim();
    if (t.startsWith("```")) {
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) code.push(lines[i++]);
      i++;
      blocks.push(
        <pre className="code-block" key={key++}>
          <code>{code.join("\n")}</code>
        </pre>
      );
      continue;
    }
    const dm = t.match(DIAGRAM_LINE);
    if (dm) {
      blocks.push(<DiagramFigure key={key++} id={dm[1]} caption={dm[2]} />);
      i++;
      continue;
    }
    if (t.startsWith("#### ") || t.startsWith("### ")) {
      blocks.push(<h4 key={key++}>{inline(t.replace(/^#+\s/, ""))}</h4>);
      i++;
      continue;
    }
    if (t.startsWith("## ") || t.startsWith("# ")) {
      blocks.push(<h3 key={key++}>{inline(t.replace(/^#+\s/, ""))}</h3>);
      i++;
      continue;
    }
    if (t.startsWith("|")) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        const r = lines[i].trim();
        if (!/^\|[\s:|-]+\|$/.test(r)) rows.push(r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim()));
        i++;
      }
      const [head, ...body] = rows;
      blocks.push(
        <div className="table-wrap" key={key++}>
          <table>
            <thead>
              <tr>{head.map((c, j) => <th key={j}>{inline(c)}</th>)}</tr>
            </thead>
            <tbody>
              {body.map((r, ri) => (
                <tr key={ri}>{r.map((c, j) => <td key={j}>{inline(c)}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }
    if (t.startsWith("> ")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) q.push(lines[i++].trim().replace(/^>\s?/, ""));
      blocks.push(
        <blockquote key={key++}>
          {q.map((l, j) => (
            <p key={j}>{inline(l)}</p>
          ))}
        </blockquote>
      );
      continue;
    }
    if (/^[-*] /.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*] /.test(lines[i].trim())) items.push(lines[i++].trim().slice(2));
      blocks.push(
        <ul key={key++}>
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </ul>
      );
      continue;
    }
    if (/^\d+[.)] /.test(t)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+[.)] /.test(lines[i].trim())) items.push(lines[i++].trim().replace(/^\d+[.)] /, ""));
      blocks.push(
        <ol key={key++}>
          {items.map((it, j) => (
            <li key={j}>{inline(it)}</li>
          ))}
        </ol>
      );
      continue;
    }
    if (t === "") {
      i++;
      continue;
    }
    blocks.push(<p key={key++}>{inline(t)}</p>);
    i++;
  }
  return <div className={`md ${className || ""}`}>{blocks}</div>;
}

// ───────────── Diagram figure with style toggle + zoom ─────────────

const VARIANT_KEY = "study-classroom-diagram-style";

export function DiagramFigure({ id, caption, explanation, labels }: { id: string; caption?: string; explanation?: string; labels?: { label: string; meaning: string }[] }) {
  const def = DIAGRAMS[id];
  const [variant, setVariant] = useState<DiagramVariant>(() => (localStorage.getItem(VARIANT_KEY) as DiagramVariant) || "notebook");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!def) return <div className="diagram-missing">Diagram "{id}" is not in the diagram library yet.</div>;
  const choose = (v: DiagramVariant) => {
    setVariant(v);
    localStorage.setItem(VARIANT_KEY, v);
  };
  const C = def.Component;
  return (
    <figure className="diagram">
      <div className="diagram-bar">
        <span className="diagram-title">{caption || def.title}</span>
        <div className="seg" role="group" aria-label="Diagram style">
          <button className={variant === "notebook" ? "on" : ""} onClick={() => choose("notebook")} title="Hand-drawn teaching diagram">
            <PenLine size={14} /> <span>Notebook</span>
          </button>
          <button className={variant === "exam" ? "on" : ""} onClick={() => choose("exam")} title="Clean exam-ready diagram">
            <FileText size={14} /> <span>Exam</span>
          </button>
        </div>
        <button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open larger view" title="Open larger view">
          <Maximize2 size={16} />
        </button>
      </div>
      <div className="diagram-scroll" onClick={() => setOpen(true)}>
        <C variant={variant} />
      </div>
      {(explanation || labels) && (
        <figcaption>
          {explanation && <p>{inline(explanation)}</p>}
          {labels && (
            <dl className="label-list">
              {labels.map((l) => (
                <Fragment key={l.label}>
                  <dt>{l.label}</dt>
                  <dd>{inline(l.meaning)}</dd>
                </Fragment>
              ))}
            </dl>
          )}
        </figcaption>
      )}
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={caption || def.title} onClick={() => setOpen(false)}>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <div className="diagram-bar">
              <span className="diagram-title">{caption || def.title}</span>
              <div className="seg">
                <button className={variant === "notebook" ? "on" : ""} onClick={() => choose("notebook")}>
                  Notebook
                </button>
                <button className={variant === "exam" ? "on" : ""} onClick={() => choose("exam")}>
                  Exam
                </button>
              </div>
              <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <div className="lightbox-svg">
              <C variant={variant} />
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}

// ───────────── Badges, progress ─────────────

export function PyqBadge({ label }: { label: PYQLabel }) {
  const cls = label.split(" ")[0].toLowerCase();
  return <span className={`badge badge-${cls}`}>{label}</span>;
}

export function StatusBadge({ status }: { status: TopicStatus }) {
  return <span className={`status-badge st-${status}`}>{STATUS_LABEL[status]}</span>;
}

export function Bar({ value, color, label }: { value: number; color?: string; label?: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="bar" role="progressbar" aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
      <div className="bar-fill" style={{ width: `${v}%`, background: color }} />
    </div>
  );
}

export function Ring({ value, size = 96, stroke = 9, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} className="ring-track" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          className="ring-fill"
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v / 100)}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  );
}

export function EmptyState({ icon, title, children }: { icon?: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="empty">
      {icon}
      <h3>{title}</h3>
      {children}
    </div>
  );
}

export function timeAgo(ms?: number): string {
  if (!ms) return "Never";
  const s = (Date.now() - ms) / 1000;
  if (s < 60) return "Just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const d = Math.floor(s / 86400);
  if (d < 7) return `${d} day${d > 1 ? "s" : ""} ago`;
  return new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

/** CSS variables for a unit's accent colour; CSS picks the light or dark value. */
export function unitStyle(u: { color: string; colorDark?: string }): React.CSSProperties {
  return { ["--u" as string]: u.color, ["--ud" as string]: u.colorDark || u.color } as React.CSSProperties;
}
