/**
 * Content repository — the single place the UI reads content from.
 *
 * Built-in content (syllabus.ts, content.ts, pyqs.ts) is merged with content
 * you import or edit in Settings → Content (kept in this browser's storage).
 * User content overrides built-in content with the same id.
 */
import { subjects as builtInSubjects } from "./syllabus";
import { lessons as adsLessons } from "./content";
import { dbmsLessons } from "./content-dbms";
import { pyqBank as builtInPyqs } from "./pyqs";

/** Add each new subject's lesson file here. */
const builtInLessons = { ...adsLessons, ...dbmsLessons };
import type { ContentPack, Lesson, PYQLabel, PYQRecord, Subject, Unit } from "./types";

const USER_CONTENT_KEY = "study-classroom-content-v1";

interface UserContent {
  subjects: Subject[];
  lessons: Record<string, Lesson>;
  pyqs: PYQRecord[];
}

function emptyUserContent(): UserContent {
  return { subjects: [], lessons: {}, pyqs: [] };
}

export function loadUserContent(): UserContent {
  try {
    const raw = localStorage.getItem(USER_CONTENT_KEY);
    if (!raw) return emptyUserContent();
    return { ...emptyUserContent(), ...JSON.parse(raw) };
  } catch {
    return emptyUserContent();
  }
}

function saveUserContent(c: UserContent) {
  localStorage.setItem(USER_CONTENT_KEY, JSON.stringify(c));
}

export interface Catalog {
  subjects: Subject[];
  lessons: Record<string, Lesson>;
  pyqs: PYQRecord[];
  /** ids of lessons that come from user edits/imports */
  userLessonIds: Set<string>;
  userSubjectIds: Set<string>;
}

export function buildCatalog(): Catalog {
  const user = loadUserContent();
  const subjectMap = new Map<string, Subject>();
  builtInSubjects.forEach((s) => subjectMap.set(s.id, s));
  user.subjects.forEach((s) => subjectMap.set(s.id, s));
  const pyqMap = new Map<string, PYQRecord>();
  builtInPyqs.forEach((p) => pyqMap.set(p.id, p));
  user.pyqs.forEach((p) => pyqMap.set(p.id, p));
  return {
    subjects: [...subjectMap.values()],
    lessons: { ...builtInLessons, ...user.lessons },
    pyqs: [...pyqMap.values()],
    userLessonIds: new Set(Object.keys(user.lessons)),
    userSubjectIds: new Set(user.subjects.map((s) => s.id)),
  };
}

// ───────────── Lookups ─────────────

export function topicIdsOf(subject: Subject): string[] {
  return subject.units.flatMap((u) => u.topics.map((t) => t.id));
}

export interface TopicRef {
  subject: Subject;
  unit: Unit;
  unitIndex: number;
  topicIndex: number;
  id: string;
  title: string;
}

export function findTopic(catalog: Catalog, topicId: string): TopicRef | null {
  for (const subject of catalog.subjects) {
    for (let ui = 0; ui < subject.units.length; ui++) {
      const unit = subject.units[ui];
      const ti = unit.topics.findIndex((t) => t.id === topicId);
      if (ti >= 0) return { subject, unit, unitIndex: ui, topicIndex: ti, id: topicId, title: unit.topics[ti].title };
    }
  }
  return null;
}

export function flatTopics(subject: Subject): TopicRef[] {
  return subject.units.flatMap((unit, unitIndex) =>
    unit.topics.map((t, topicIndex) => ({ subject, unit, unitIndex, topicIndex, id: t.id, title: t.title }))
  );
}

// ───────────── Unified question list for the PYQ library ─────────────

export interface LibraryQuestion {
  key: string;
  subjectId: string;
  unitId: string;
  topicId?: string;
  label: PYQLabel;
  question: string;
  marks?: number;
  session?: string;
  year?: number;
  questionNo?: string;
  sources: PYQRecord["sources"];
  answer?: string;
  simplified?: string;
  note?: string;
  origin: "bank" | "lesson";
}

export function libraryQuestions(catalog: Catalog): LibraryQuestion[] {
  const out: LibraryQuestion[] = catalog.pyqs.map((p) => ({ ...p, key: p.id, origin: "bank" as const }));
  for (const subject of catalog.subjects) {
    for (const unit of subject.units) {
      for (const t of unit.topics) {
        const lesson = catalog.lessons[t.id];
        if (!lesson) continue;
        lesson.pyqs.forEach((p, i) => {
          const marks = p.marks ? parseInt(p.marks, 10) : undefined;
          out.push({
            key: `${t.id}#pyq${i}`,
            subjectId: subject.id,
            unitId: unit.id,
            topicId: t.id,
            label: p.label,
            question: p.question,
            marks: Number.isFinite(marks) ? marks : undefined,
            session: p.session,
            sources: [],
            answer: p.answer,
            origin: "lesson",
          });
        });
        (lesson.examQuestions || []).forEach((q, i) => {
          out.push({
            key: `${t.id}#exam${i}`,
            subjectId: subject.id,
            unitId: unit.id,
            topicId: t.id,
            label: "PRACTICE QUESTION",
            question: q.question,
            marks: q.marks,
            sources: [],
            answer: q.answer,
            simplified: q.simplified,
            origin: "lesson",
          });
        });
      }
    }
  }
  return out;
}

// ───────────── Import / export / editing ─────────────

export function exportContentPack(catalog: Catalog, subjectId?: string): ContentPack {
  const subjects = subjectId ? catalog.subjects.filter((s) => s.id === subjectId) : catalog.subjects;
  const ids = new Set(subjects.flatMap(topicIdsOf));
  const lessons: Record<string, Lesson> = {};
  for (const [k, v] of Object.entries(catalog.lessons)) if (ids.has(k)) lessons[k] = v;
  const pyqs = catalog.pyqs.filter((p) => subjects.some((s) => s.id === p.subjectId));
  return { format: "my-classroom-content", version: 1, exportedAt: new Date().toISOString(), subjects, lessons, pyqs };
}

/** Validates and merges a content pack into user content. Returns a summary or throws. */
export function importContentPack(json: string): string {
  const pack = JSON.parse(json) as ContentPack;
  if (pack.format !== "my-classroom-content") throw new Error('Not a $tudyHub content pack (missing format: "my-classroom-content").');
  const user = loadUserContent();
  let s = 0,
    l = 0,
    q = 0;
  for (const subj of pack.subjects || []) {
    if (!subj.id || !subj.name || !Array.isArray(subj.units)) throw new Error(`Subject is missing id, name or units.`);
    user.subjects = user.subjects.filter((x) => x.id !== subj.id).concat(subj);
    s++;
  }
  for (const [id, lesson] of Object.entries(pack.lessons || {})) {
    validateLesson(lesson, id);
    user.lessons[id] = lesson;
    l++;
  }
  for (const p of pack.pyqs || []) {
    if (!p.id || !p.question || !p.label) throw new Error("A PYQ is missing id, question or label.");
    user.pyqs = user.pyqs.filter((x) => x.id !== p.id).concat(p);
    q++;
  }
  saveUserContent(user);
  return `Imported ${s} subject(s), ${l} lesson(s), ${q} PYQ(s).`;
}

export function validateLesson(lesson: Lesson, id = "lesson") {
  if (typeof lesson !== "object" || lesson === null) throw new Error(`${id}: lesson must be an object.`);
  if (!Array.isArray(lesson.quiz)) throw new Error(`${id}: "quiz" must be an array (use [] if none).`);
  if (!Array.isArray(lesson.pyqs)) throw new Error(`${id}: "pyqs" must be an array (use [] if none).`);
  for (const p of lesson.pyqs) {
    if ((p.label === "VERIFIED PYQ" || p.label === "REPEATED PYQ") && !p.session)
      throw new Error(`${id}: a ${p.label} needs a session — otherwise label it EXPECTED QUESTION.`);
  }
}

export function saveUserLesson(topicId: string, lesson: Lesson) {
  validateLesson(lesson, topicId);
  const user = loadUserContent();
  user.lessons[topicId] = lesson;
  saveUserContent(user);
}

export function removeUserLesson(topicId: string) {
  const user = loadUserContent();
  delete user.lessons[topicId];
  saveUserContent(user);
}

export function saveUserSubject(subject: Subject) {
  const user = loadUserContent();
  user.subjects = user.subjects.filter((s) => s.id !== subject.id).concat(subject);
  saveUserContent(user);
}

export function removeUserSubject(subjectId: string) {
  const user = loadUserContent();
  user.subjects = user.subjects.filter((s) => s.id !== subjectId);
  saveUserContent(user);
}

const UNIT_COLORS: [string, string][] = [
  ["#2b6cb0", "#4f8fd6"],
  ["#2f855a", "#3d9f6c"],
  ["#805ad5", "#9b7be3"],
  ["#c05621", "#d9753a"],
  ["#b7307a", "#d0559a"],
];

/**
 * Turn pasted syllabus text into units and topics.
 *   Unit I: Trees (9 hours)
 *   Tree terminology; Binary tree properties
 *   - Traversals
 * A line starting with "Unit" starts a unit. Other lines become topics;
 * a line containing ";"-separated items is split into several topics.
 */
export function parseSyllabus(subjectId: string, text: string): Unit[] {
  const units: Unit[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.replace(/^[\s\-•*\d.)]+/, "").trim();
    if (!line) continue;
    if (/^unit\b/i.test(rawLine.trim())) {
      const hoursMatch = line.match(/(\d+)\s*(h|hrs|hours)\b/i);
      const n = units.length;
      const [color, colorDark] = UNIT_COLORS[n % UNIT_COLORS.length];
      units.push({
        id: `${subjectId}-u${n + 1}`,
        title: line.replace(/\(?\s*\d+\s*(h|hrs|hours)\s*\)?/i, "").trim(),
        hours: hoursMatch ? parseInt(hoursMatch[1], 10) : 0,
        color,
        colorDark,
        topics: [],
      });
      continue;
    }
    if (units.length === 0) continue;
    const unit = units[units.length - 1];
    const parts = line.includes(";") ? line.split(";") : [line];
    for (const part of parts) {
      const title = part.trim().replace(/\.$/, "");
      if (title) unit.topics.push({ id: `${unit.id}-t${unit.topics.length + 1}`, title });
    }
  }
  return units;
}
