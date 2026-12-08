/**
 * Learning progress — stored in this browser's localStorage.
 *
 * IMPORTANT: localStorage is per browser, per device. It does NOT sync between
 * your PC and phone. Use Settings → Backup (export/import) to move progress,
 * or set up the optional cloud sync described in README.md.
 */

const STORAGE_KEY = "study-classroom-progress-v2";
const LEGACY_KEY = "study-classroom-progress-v1";

export type TopicStatus = "not-started" | "in-progress" | "completed" | "needs-revision";

export const STATUS_LABEL: Record<TopicStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  completed: "Completed",
  "needs-revision": "Needs revision",
};

export interface QuizAttempt {
  scope: "topic" | "unit" | "subject";
  scopeId: string; // topic id, unit id or subject id
  subjectId: string;
  correct: number;
  total: number;
  at: number; // epoch ms
  /** per-topic breakdown, used to find weak topics from unit tests */
  byTopic?: Record<string, { correct: number; total: number }>;
}

export interface ActivityEvent {
  type: "opened" | "status" | "quiz";
  topicId?: string;
  subjectId: string;
  detail?: string;
  at: number;
}

export type ThemePref = "light" | "dark" | "system";

export interface ProgressState {
  version: 2;
  topicStatus: Record<string, TopicStatus>;
  lastStudied: Record<string, number>; // topicId → epoch ms
  lastSubjectId: string;
  lastTopicId: string | null;
  quizHistory: QuizAttempt[];
  activity: ActivityEvent[];
  theme: ThemePref;
}

export function defaultState(): ProgressState {
  return {
    version: 2,
    topicStatus: {},
    lastStudied: {},
    lastSubjectId: "ads",
    lastTopicId: null,
    quizHistory: [],
    activity: [],
    theme: "system",
  };
}

interface LegacyV1 {
  completedTopics?: Record<string, true>;
  lastSubjectId?: string;
  lastTopicId?: string | null;
  quizScores?: Record<string, { correct: number; total: number }>;
}

/** Converts a v1 (or partial/unknown) object into a v2 state. */
export function normalise(raw: unknown): ProgressState {
  const base = defaultState();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Partial<ProgressState> & LegacyV1;
  if (r.version === 2) {
    return { ...base, ...r, version: 2 };
  }
  // v1 migration
  const topicStatus: Record<string, TopicStatus> = {};
  Object.keys(r.completedTopics || {}).forEach((id) => (topicStatus[id] = "completed"));
  const now = Date.now();
  const quizHistory: QuizAttempt[] = Object.entries(r.quizScores || {}).map(([topicId, s]) => ({
    scope: "topic",
    scopeId: topicId,
    subjectId: r.lastSubjectId || "ads",
    correct: s.correct,
    total: s.total,
    at: now,
  }));
  return {
    ...base,
    topicStatus,
    lastSubjectId: r.lastSubjectId || base.lastSubjectId,
    lastTopicId: r.lastTopicId ?? null,
    quizHistory,
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return normalise(JSON.parse(raw));
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) return normalise(JSON.parse(legacy));
  } catch {
    // fall through
  }
  return defaultState();
}

export function saveProgress(state: ProgressState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage may be unavailable (private browsing etc.)
  }
}

export function exportProgress(state: ProgressState): string {
  return JSON.stringify({ app: "my-classroom", exportedAt: new Date().toISOString(), ...state }, null, 2);
}

/** Parses a backup file (v1 or v2). Throws on invalid JSON. */
export function parseProgressBackup(json: string): ProgressState {
  return normalise(JSON.parse(json));
}

// ───────────── Derived helpers ─────────────

export function statusOf(p: ProgressState, topicId: string): TopicStatus {
  return p.topicStatus[topicId] || "not-started";
}

export function latestTopicQuiz(p: ProgressState, topicId: string): QuizAttempt | undefined {
  for (let i = p.quizHistory.length - 1; i >= 0; i--) {
    const a = p.quizHistory[i];
    if (a.scope === "topic" && a.scopeId === topicId) return a;
  }
  return undefined;
}

/** Latest known score for a topic from any quiz scope (topic quiz or unit test). */
export function latestTopicScore(p: ProgressState, topicId: string): { correct: number; total: number; at: number } | undefined {
  for (let i = p.quizHistory.length - 1; i >= 0; i--) {
    const a = p.quizHistory[i];
    if (a.scope === "topic" && a.scopeId === topicId) return { correct: a.correct, total: a.total, at: a.at };
    const b = a.byTopic?.[topicId];
    if (b && b.total > 0) return { ...b, at: a.at };
  }
  return undefined;
}

export const WEAK_THRESHOLD = 0.6;

/** Weak = marked "needs revision" or latest quiz score below 60%. */
export function isWeak(p: ProgressState, topicId: string): boolean {
  if (statusOf(p, topicId) === "needs-revision") return true;
  const s = latestTopicScore(p, topicId);
  return !!s && s.total > 0 && s.correct / s.total < WEAK_THRESHOLD;
}

export function pushActivity(list: ActivityEvent[], e: ActivityEvent): ActivityEvent[] {
  const next = list.concat(e);
  return next.length > 300 ? next.slice(next.length - 300) : next;
}
