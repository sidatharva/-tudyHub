/** Settings: appearance, backup, content management (import/export/editor), sync info. */
import { useState } from "react";
import { Download, Upload, RotateCcw, Save, Trash2, Plus, Cloud, Palette, Database, FileJson, Shapes } from "lucide-react";
import { DIAGRAMS } from "./diagrams";
import { DiagramFigure } from "./ui";
import {
  exportContentPack,
  importContentPack,
  loadUserContent,
  parseSyllabus,
  removeUserLesson,
  removeUserSubject,
  saveUserLesson,
  saveUserSubject,
} from "../data/repository";
import type { Lesson, Subject } from "../data/types";
import { navigate, useApp } from "../store/AppState";
import { defaultState, exportProgress, parseProgressBackup, ThemePref } from "../store/progress";

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function readFile(cb: (text: string) => void) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/json,.json";
  input.onchange = () => {
    const f = input.files?.[0];
    if (!f) return;
    f.text().then(cb);
  };
  input.click();
}

const TABS = [
  ["general", "Appearance", Palette],
  ["backup", "Backup & restore", Database],
  ["content", "Content", FileJson],
  ["diagrams", "Diagram library", Shapes],
  ["sync", "Sync between devices", Cloud],
] as const;

export default function Settings() {
  const { route } = useApp();
  const tab = route[1] || "general";
  return (
    <div className="page narrow">
      <header className="page-head">
        <h1>Settings</h1>
      </header>
      <div className="tabs" role="tablist">
        {TABS.map(([id, label, Icon]) => (
          <a key={id} role="tab" aria-selected={tab === id} className={`tab ${tab === id ? "on" : ""}`} href={`#/settings/${id}`}>
            <Icon size={15} /> {label}
          </a>
        ))}
      </div>
      {tab === "general" && <General />}
      {tab === "backup" && <Backup />}
      {tab === "content" && <Content />}
      {tab === "diagrams" && (
        <>
          <p className="muted">Every diagram available to lessons. Reference one in lesson data with its id, e.g. <code>{"{ \"id\": \"bfs-dfs\", \"caption\": \"...\" }"}</code> or a markdown line <code>[[diagram:bfs-dfs]]</code>.</p>
          {Object.keys(DIAGRAMS).map((id) => (
            <DiagramFigure key={id} id={id} caption={`${DIAGRAMS[id].title}  ·  id: ${id}`} />
          ))}
        </>
      )}
      {tab === "sync" && <SyncInfo />}
    </div>
  );
}

function General() {
  const { progress, setProgress } = useApp();
  return (
    <section className="card">
      <h2>Theme</h2>
      <div className="seg big" role="radiogroup" aria-label="Theme">
        {(["light", "dark", "system"] as ThemePref[]).map((t) => (
          <button key={t} role="radio" aria-checked={progress.theme === t} className={progress.theme === t ? "on" : ""} onClick={() => setProgress((p) => ({ ...p, theme: t }))}>
            {t[0].toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>
      <p className="muted small">Diagrams always stay on white paper so they look like your notebook. Pick the Notebook or Exam style on any diagram, and the app remembers your choice.</p>
    </section>
  );
}

function Backup() {
  const { progress, setProgress } = useApp();
  const [msg, setMsg] = useState("");
  return (
    <section className="card">
      <h2>Progress backup</h2>
      <p className="muted">Your progress is saved in this browser only. Export a backup regularly, and import it on another device or browser to carry on there.</p>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => download(`my-classroom-progress-${new Date().toISOString().slice(0, 10)}.json`, exportProgress(progress))}>
          <Download size={16} /> Export progress
        </button>
        <button
          className="btn btn-ghost"
          onClick={() =>
            readFile((text) => {
              try {
                const next = parseProgressBackup(text);
                if (!confirm("Replace the progress in this browser with the backup?")) return;
                setProgress(() => next);
                setMsg("Progress restored.");
              } catch {
                setMsg("That file is not a valid progress backup.");
              }
            })
          }
        >
          <Upload size={16} /> Import progress
        </button>
        <button
          className="btn btn-danger"
          onClick={() => {
            if (confirm("Reset ALL progress in this browser? Export a backup first if you might need it.")) {
              setProgress((p) => ({ ...defaultState(), theme: p.theme }));
              setMsg("Progress reset.");
            }
          }}
        >
          <RotateCcw size={16} /> Reset progress
        </button>
      </div>
      {msg && <p className="notice">{msg}</p>}
    </section>
  );
}

function Content() {
  const { catalog, subject, reloadCatalog, setSubject } = useApp();
  const user = loadUserContent();
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  // new subject
  const [ns, setNs] = useState({ id: "", code: "", name: "", category: "", semester: subject.semester || "", syllabus: "" });
  const preview = ns.id ? parseSyllabus(ns.id, ns.syllabus) : [];

  // lesson editor
  const [topicId, setTopicId] = useState("");
  const [json, setJson] = useState("");
  const topics = subject.units.flatMap((u) => u.topics);

  const flash = (m: string, isErr = false) => {
    setMsg(isErr ? "" : m);
    setErr(isErr ? m : "");
  };

  return (
    <>
      <section className="card">
        <h2>Content packs (JSON)</h2>
        <p className="muted">A content pack holds subjects, lessons and PYQs. Export one to back up your edits or to move them into the source files. Import a pack to add a subject or update lessons without rebuilding the app.</p>
        <div className="btn-row">
          <button className="btn btn-ghost" onClick={() => download(`content-${subject.id}.json`, JSON.stringify(exportContentPack(catalog, subject.id), null, 2))}>
            <Download size={16} /> Export {subject.code}
          </button>
          <button className="btn btn-ghost" onClick={() => download("content-all.json", JSON.stringify(exportContentPack(catalog), null, 2))}>
            <Download size={16} /> Export all subjects
          </button>
          <button
            className="btn btn-primary"
            onClick={() =>
              readFile((text) => {
                try {
                  flash(importContentPack(text));
                  reloadCatalog();
                } catch (e) {
                  flash(String((e as Error).message), true);
                }
              })
            }
          >
            <Upload size={16} /> Import content pack
          </button>
        </div>
        {(Object.keys(user.lessons).length > 0 || user.subjects.length > 0) && (
          <p className="muted small">
            This browser has {user.subjects.length} imported/added subject(s) and {Object.keys(user.lessons).length} edited lesson(s) on top of the built-in content.
          </p>
        )}
      </section>

      <section className="card">
        <h2>Add a subject from its syllabus</h2>
        <div className="form-grid">
          <label>
            Short id <input value={ns.id} onChange={(e) => setNs({ ...ns, id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "") })} placeholder="e.g. dbms" />
          </label>
          <label>
            Course code <input value={ns.code} onChange={(e) => setNs({ ...ns, code: e.target.value })} placeholder="from your official syllabus" />
          </label>
          <label className="wide">
            Subject name <input value={ns.name} onChange={(e) => setNs({ ...ns, name: e.target.value })} />
          </label>
          <label>
            Category <input value={ns.category} onChange={(e) => setNs({ ...ns, category: e.target.value })} placeholder="e.g. Programme Core Course" />
          </label>
          <label>
            Semester <input value={ns.semester} onChange={(e) => setNs({ ...ns, semester: e.target.value })} />
          </label>
          <label className="wide">
            Syllabus text
            <textarea
              rows={8}
              value={ns.syllabus}
              onChange={(e) => setNs({ ...ns, syllabus: e.target.value })}
              placeholder={"Unit I — Introduction (7 hours)\nTopic one; Topic two\nTopic three\nUnit II — ...\n..."}
            />
            <span className="muted small">Start each unit with a line beginning "Unit". Put each topic on its own line, or separate topics with ";".</span>
          </label>
        </div>
        {preview.length > 0 && (
          <p className="muted small">
            Preview: {preview.length} unit(s), {preview.reduce((a, u) => a + u.topics.length, 0)} topic(s) — {preview.map((u) => `${u.title} (${u.topics.length})`).join(" · ")}
          </p>
        )}
        <button
          className="btn btn-primary"
          disabled={!ns.id || !ns.name || preview.length === 0}
          onClick={() => {
            const existing = catalog.subjects.find((s) => s.id === ns.id);
            if (existing && existing.units.length > 0 && !confirm(`"${existing.name}" already has a syllabus. Replace it?`)) return;
            const s: Subject = {
              id: ns.id,
              code: ns.code || existing?.code || "",
              name: ns.name,
              category: ns.category || existing?.category,
              semester: ns.semester,
              university: existing?.university || subject.university,
              status: "active",
              units: preview,
            };
            saveUserSubject(s);
            reloadCatalog();
            setSubject(s.id);
            flash(`Added ${s.name} with ${preview.length} units.`);
          }}
        >
          <Plus size={16} /> Save subject
        </button>
        <p className="muted small">To fill an upcoming subject (e.g. DBMS), use the same short id it already has ({catalog.subjects.filter((s) => s.units.length === 0).map((s) => s.id).join(", ") || "none"}).</p>
        {user.subjects.length > 0 && (
          <ul className="mini-list">
            {user.subjects.map((s) => (
              <li key={s.id}>
                <span>
                  {s.code} {s.name} <span className="muted small">(added in this browser)</span>
                </span>
                <button
                  className="icon-btn"
                  aria-label={`Remove ${s.name}`}
                  onClick={() => {
                    if (!confirm(`Remove the added syllabus for ${s.name}? Progress is kept.`)) return;
                    removeUserSubject(s.id);
                    reloadCatalog();
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <h2>Lesson editor</h2>
        <p className="muted small">
          Edit any {subject.code} lesson as JSON, using the schema in <code>src/data/types.ts</code>. Saved edits override the built-in lesson in this browser. Export a content pack to keep them.
        </p>
        <div className="btn-row">
          <select
            value={topicId}
            onChange={(e) => {
              const id = e.target.value;
              setTopicId(id);
              const blank: Lesson = { intro: "", objectives: [], sections: [{ title: "", markdown: "" }], quiz: [], pyqs: [] };
              setJson(JSON.stringify(catalog.lessons[id] || blank, null, 2));
              flash("");
            }}
            aria-label="Topic to edit"
          >
            <option value="">Choose a topic…</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {catalog.userLessonIds.has(t.id) ? "✎ " : ""}
                {t.title}
              </option>
            ))}
          </select>
        </div>
        {topicId && (
          <>
            <textarea className="code-editor" rows={18} value={json} onChange={(e) => setJson(e.target.value)} spellCheck={false} aria-label="Lesson JSON" />
            <div className="btn-row">
              <button
                className="btn btn-primary"
                onClick={() => {
                  try {
                    saveUserLesson(topicId, JSON.parse(json));
                    reloadCatalog();
                    flash("Lesson saved.");
                  } catch (e) {
                    flash(String((e as Error).message), true);
                  }
                }}
              >
                <Save size={16} /> Save lesson
              </button>
              <button className="btn btn-ghost" onClick={() => navigate(`learn/${topicId}`)}>
                Preview
              </button>
              {catalog.userLessonIds.has(topicId) && (
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    if (!confirm("Discard your edits and go back to the built-in lesson?")) return;
                    removeUserLesson(topicId);
                    reloadCatalog();
                    setTopicId("");
                    flash("Reverted to built-in lesson.");
                  }}
                >
                  <RotateCcw size={16} /> Revert to built-in
                </button>
              )}
            </div>
          </>
        )}
      </section>
      {msg && <p className="notice">{msg}</p>}
      {err && <p className="notice error">{err}</p>}
    </>
  );
}

function SyncInfo() {
  return (
    <section className="card">
      <h2>Using $tudyHub on your PC and phone</h2>
      <p>
        Progress is currently stored <strong>only in the browser you are using</strong>, in localStorage. Your PC and your phone each keep their own copy, and the two <strong>do not sync automatically</strong>.
      </p>
      <h3>What works today</h3>
      <ol>
        <li>On the device you studied on, go to Settings → Backup & restore → Export progress.</li>
        <li>Move the file to the other device, for example through Google Drive or email.</li>
        <li>On the other device, use Import progress.</li>
      </ol>
      <h3>Automatic sync (not set up yet)</h3>
      <p className="muted">
        Automatic sync needs a backend and an account. README.md describes the recommended setup: a free Supabase project with email login and one table for progress. Its public key goes in a <code>.env</code> file, never in the code. Ask for it when you want it, and it will be added to this
        project in place.
      </p>
    </section>
  );
}
