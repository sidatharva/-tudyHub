/**
 * Central content schema for $tudyHub.
 *
 * Every subject, unit, topic, lesson, quiz and PYQ in the app follows these
 * shapes. The UI never hardcodes subject content — it renders whatever data
 * matches these types. To add a subject or lesson, add data; don't add pages.
 */

// ───────────────────────── Syllabus ─────────────────────────

export interface Topic {
  id: string; // globally unique, e.g. "ads-u1-t3"
  title: string;
}

export interface Unit {
  id: string; // e.g. "ads-u1"
  title: string; // e.g. "Unit I — Trees"
  hours: number;
  topics: Topic[];
  caseStudy?: string;
  color: string; // accent in light theme
  colorDark?: string; // accent in dark theme (falls back to color)
}

export type SubjectStatus = "active" | "upcoming" | "completed";

export interface Subject {
  id: string;
  code: string;
  name: string;
  university: string;
  semester?: string; // e.g. "SE Computer Science · Semester IV"
  category?: string; // e.g. "Programme Core Course"
  status: SubjectStatus;
  units: Unit[];
}

// ───────────────────────── Lessons ─────────────────────────

export type Difficulty = "Easy" | "Medium" | "Hard";

/** A diagram placed in a lesson. `id` must exist in components/diagrams. */
export interface DiagramRef {
  id: string;
  caption: string;
  explanation?: string; // short paragraph shown under the diagram
  labels?: { label: string; meaning: string }[]; // "what each label means"
}

export interface Definition {
  term: string;
  definition: string;
}

/** A free-form notes section. `markdown` supports headings (###), lists,
 *  numbered lists, tables, code fences, **bold**, `code`, > callouts and
 *  inline diagrams written as a line: [[diagram:some-id|Optional caption]] */
export interface NoteSection {
  title: string;
  markdown: string;
}

export type ExamQuestionKind = "definition" | "short" | "long" | "diagram";

/** An exam-style question written for this app (not a past paper). */
export interface ExamQuestion {
  kind: ExamQuestionKind;
  question: string;
  marks?: number;
  answer: string; // markdown, sized for the marks
  simplified?: string; // plain-English version if the answer is technical
}

export interface RevisionBlock {
  points: string[];
  keyTerms?: string[];
  memoryTricks?: string[];
  commonMistakes?: string[];
  summary?: string;
}

export type QuizType = "mcq" | "truefalse" | "fill" | "short";

export interface QuizQuestion {
  id: string;
  /** Defaults to "mcq" when omitted (all older lessons). */
  type?: QuizType;
  prompt: string;
  /** mcq / truefalse */
  options?: string[];
  correctIndex?: number;
  /** fill: accepted answers (case/space-insensitive) */
  answers?: string[];
  /** short: model answer the learner compares against */
  modelAnswer?: string;
  /** optional diagram shown above the question (diagram identification) */
  diagram?: string;
  explanation: string;
}

export type PYQLabel = "VERIFIED PYQ" | "REPEATED PYQ" | "EXPECTED QUESTION" | "PRACTICE QUESTION";

/** Lightweight per-lesson question kept for older lessons. */
export interface PYQItem {
  question: string;
  marks?: string;
  session?: string;
  label: PYQLabel;
  answer?: string;
}

export interface Lesson {
  // ── 1. Introduction
  intro?: string;
  objectives?: string[];
  difficulty?: Difficulty;
  minutes?: number;

  // ── 2. Understand the concept
  concept?: {
    what: string;
    why: string;
    how: string;
    where: string;
    terminology?: Definition[];
  };

  // ── 3. Detailed notes
  sections?: NoteSection[];
  definitions?: Definition[];

  // ── 4. Visual explanation
  diagrams?: DiagramRef[];

  // ── 5. Real-world example
  example?: { title: string; markdown: string };

  // ── 6. Exam preparation
  examQuestions?: ExamQuestion[];

  // ── 7. Quick revision
  revision?: RevisionBlock;

  // ── Quiz + questions linked to this topic
  quiz: QuizQuestion[];
  pyqs: PYQItem[];

  /** Older lessons are a single markdown document. The renderer splits it
   *  into the chapter structure automatically. Structured fields win. */
  notesMarkdown?: string;
}

// ───────────────────────── PYQ bank ─────────────────────────

export interface PYQSource {
  name: string; // document name as published
  url?: string; // exact URL that was opened
  paperCourse?: string; // course code/pattern printed on the paper
}

/** A question from the central PYQ bank (src/data/pyqs.ts). */
export interface PYQRecord {
  id: string;
  subjectId: string;
  unitId: string;
  topicId?: string;
  label: PYQLabel;
  question: string;
  marks?: number;
  session?: string; // e.g. "May/June 2024"
  year?: number;
  questionNo?: string;
  /** All papers this question was seen in (2+ ⇒ REPEATED PYQ). */
  sources: PYQSource[];
  answer?: string; // markdown
  simplified?: string;
  note?: string; // caveats, e.g. "from the 2019-pattern paper"
}

// ───────────────────────── Content packs (import / export) ─────────────────────────

export interface ContentPack {
  format: "my-classroom-content";
  version: 1;
  exportedAt?: string;
  subjects?: Subject[];
  lessons?: Record<string, Lesson>;
  pyqs?: PYQRecord[];
}
