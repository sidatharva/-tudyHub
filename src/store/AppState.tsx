/**
 * App-wide state: content catalog + learning progress + navigation.
 * Components read everything through useApp() — no prop drilling.
 */
import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { buildCatalog, Catalog, findTopic, topicIdsOf } from "../data/repository";
import type { Subject } from "../data/types";
import { loadProgress, ProgressState, pushActivity, QuizAttempt, saveProgress, TopicStatus } from "./progress";

// ───────────── Hash router (works on any static host; refresh-safe) ─────────────

export function parseHash(): string[] {
  const h = window.location.hash.replace(/^#\/?/, "");
  return h.split("/").filter(Boolean).map(decodeURIComponent);
}

export function navigate(path: string) {
  const target = "#/" + path.replace(/^\/+/, "");
  if (window.location.hash !== target) window.location.hash = target;
}

function useRoute(): string[] {
  const [route, setRoute] = useState(parseHash);
  useEffect(() => {
    const on = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0 });
      document.querySelector(".main")?.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

// ───────────── Context ─────────────

interface AppCtx {
  route: string[];
  catalog: Catalog;
  reloadCatalog: () => void;
  progress: ProgressState;
  setProgress: (fn: (p: ProgressState) => ProgressState) => void;
  subject: Subject;
  setSubject: (id: string) => void;
  openTopic: (topicId: string) => void;
  setStatus: (topicId: string, status: TopicStatus) => void;
  recordQuiz: (a: Omit<QuizAttempt, "at">) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const route = useRoute();
  const [catalog, setCatalog] = useState<Catalog>(() => buildCatalog());
  const [progress, setProgressState] = useState<ProgressState>(() => loadProgress());

  useEffect(() => saveProgress(progress), [progress]);

  // theme
  useEffect(() => {
    const apply = () => {
      const dark = progress.theme === "dark" || (progress.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
    };
    apply();
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [progress.theme]);

  const setProgress = useCallback((fn: (p: ProgressState) => ProgressState) => setProgressState(fn), []);

  const subject = useMemo(
    () => catalog.subjects.find((s) => s.id === progress.lastSubjectId) || catalog.subjects.find((s) => s.units.length > 0) || catalog.subjects[0],
    [catalog, progress.lastSubjectId]
  );

  const value: AppCtx = {
    route,
    catalog,
    reloadCatalog: () => setCatalog(buildCatalog()),
    progress,
    setProgress,
    subject,
    setSubject: (id) => setProgress((p) => ({ ...p, lastSubjectId: id })),
    openTopic: (topicId) => navigate(`learn/${topicId}`),
    setStatus: (topicId, status) => {
      const ref = findTopic(catalog, topicId);
      setProgress((p) => ({
        ...p,
        topicStatus: { ...p.topicStatus, [topicId]: status },
        activity: pushActivity(p.activity, { type: "status", topicId, subjectId: ref?.subject.id || p.lastSubjectId, detail: status, at: Date.now() }),
      }));
    },
    recordQuiz: (a) =>
      setProgress((p) => ({
        ...p,
        quizHistory: p.quizHistory.concat({ ...a, at: Date.now() }).slice(-500),
        activity: pushActivity(p.activity, {
          type: "quiz",
          topicId: a.scope === "topic" ? a.scopeId : undefined,
          subjectId: a.subjectId,
          detail: `${a.scope} ${a.correct}/${a.total}`,
          at: Date.now(),
        }),
      })),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp outside AppProvider");
  return c;
}

/** Marks a topic as opened: updates last-studied info and moves "not started" → "in progress". */
export function useTrackOpen(topicId: string | undefined) {
  const { catalog, setProgress } = useApp();
  useEffect(() => {
    if (!topicId) return;
    const ref = findTopic(catalog, topicId);
    if (!ref) return;
    setProgress((p) => ({
      ...p,
      lastTopicId: topicId,
      lastSubjectId: ref.subject.id,
      lastStudied: { ...p.lastStudied, [topicId]: Date.now() },
      topicStatus: p.topicStatus[topicId] ? p.topicStatus : { ...p.topicStatus, [topicId]: "in-progress" },
      activity: pushActivity(p.activity, { type: "opened", topicId, subjectId: ref.subject.id, at: Date.now() }),
    }));
  }, [topicId, catalog, setProgress]);
}

export function subjectStats(subject: Subject, progress: ProgressState) {
  const ids = topicIdsOf(subject);
  const count = (s: TopicStatus) => ids.filter((id) => progress.topicStatus[id] === s).length;
  const completed = count("completed");
  const lastStudied = Math.max(0, ...ids.map((id) => progress.lastStudied[id] || 0));
  return {
    total: ids.length,
    completed,
    inProgress: count("in-progress"),
    needsRevision: count("needs-revision"),
    percent: ids.length ? Math.round((completed / ids.length) * 100) : 0,
    lastStudied: lastStudied || undefined,
  };
}
