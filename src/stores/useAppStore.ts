import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { safeStorage, clamp, localDay, uid } from "../utils/storage";

export type TimerMode = "focus" | "short" | "long";
export type Environment =
  "rain" | "forest" | "library" | "coffee" | "night" | "minimal";
export type Task = {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  estimate: number;
  completedAt: number | null;
};
export type Session = {
  id: string;
  minutes: number;
  endedAt: number;
  day: string;
  taskId: string | null;
};
export type Timer = {
  id: string;
  mode: TimerMode;
  total: number;
  remaining: number;
  endAt: number | null;
  running: boolean;
};
export const initialDurations = { focus: 25, short: 5, long: 15 };
const freshTimer = (mode: TimerMode, minutes: number): Timer => ({
  id: uid(),
  mode,
  total: minutes * 60,
  remaining: minutes * 60,
  endAt: null,
  running: false,
});
export const remainingAt = (timer: Timer, now = Date.now()) =>
  timer.running && timer.endAt !== null
    ? Math.max(0, Math.ceil((timer.endAt - now) / 1000))
    : timer.remaining;

interface AppState {
  language: "en" | "ar";
  favorites: string[];
  challenge: number[];
  phoneHours: number;
  environment: Environment;
  volume: number;
  notificationSound: boolean;
  durations: Record<TimerMode, number>;
  timer: Timer;
  tasks: Task[];
  activeTaskId: string | null;
  sessions: Session[];
  notice: "focus" | "break" | null;
  setLanguage: (language: "en" | "ar") => void;
  toggleFavorite: (id: string) => void;
  toggleDay: (day: number) => void;
  restartChallenge: () => void;
  setPhoneHours: (n: number) => void;
  setEnvironment: (e: Environment) => void;
  setVolume: (v: number) => void;
  toggleSound: () => void;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  setMode: (m: TimerMode) => void;
  reconcile: () => void;
  setDurations: (d: Record<TimerMode, number>) => void;
  dismissNotice: () => void;
  addTask: (
    title: string,
    priority: Task["priority"],
    estimate: number,
  ) => void;
  editTask: (
    id: string,
    title: string,
    priority: Task["priority"],
    estimate: number,
  ) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  reorderTask: (from: string, to: string) => void;
  assignTask: (id: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      language: "en",
      favorites: [],
      challenge: [],
      phoneHours: 4,
      environment: "forest",
      volume: 0.35,
      notificationSound: false,
      durations: initialDurations,
      timer: freshTimer("focus", 25),
      tasks: [],
      activeTaskId: null,
      sessions: [],
      notice: null,
      setLanguage: (language) => set({ language }),
      toggleFavorite: (id) =>
        set((s) => ({
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((x) => x !== id)
            : [...s.favorites, id],
        })),
      toggleDay: (day) =>
        set((s) => ({
          challenge: s.challenge.includes(day)
            ? s.challenge.filter((x) => x !== day)
            : [...s.challenge, day],
        })),
      restartChallenge: () => set({ challenge: [] }),
      setPhoneHours: (n) => set({ phoneHours: clamp(n, 0, 24) }),
      setEnvironment: (environment) => set({ environment }),
      setVolume: (volume) => set({ volume: clamp(volume, 0, 1) }),
      toggleSound: () =>
        set((s) => ({ notificationSound: !s.notificationSound })),
      startTimer: () => {
        const { timer } = get();
        // A duplicate start must not move the active session's deadline.
        if (timer.running) return;
        set({
          timer: {
            ...timer,
            running: true,
            endAt: Date.now() + timer.remaining * 1000,
          },
        });
      },
      pauseTimer: () => {
        get().reconcile();
        set((s) => ({
          timer: {
            ...s.timer,
            remaining: remainingAt(s.timer),
            running: false,
            endAt: null,
          },
        }));
      },
      resetTimer: () => {
        get().reconcile();
        set((s) => ({
          timer: freshTimer(s.timer.mode, s.durations[s.timer.mode]),
        }));
      },
      setMode: (mode) => {
        get().reconcile();
        set((s) => ({ timer: freshTimer(mode, s.durations[mode]) }));
      },
      setDurations: (durations) => {
        get().reconcile();
        set((s) => {
          const d = {
            focus: clamp(Math.round(durations.focus) || 25, 1, 180),
            short: clamp(Math.round(durations.short) || 5, 1, 180),
            long: clamp(Math.round(durations.long) || 15, 1, 180),
          };
          return {
            durations: d,
            timer: freshTimer(s.timer.mode, d[s.timer.mode]),
          };
        });
      },
      reconcile: () => {
        const current = get();
        if (
          !current.timer.running ||
          current.timer.endAt === null ||
          current.timer.endAt > Date.now()
        )
          return;
        set((s) => {
          if (
            !s.timer.running ||
            s.timer.endAt === null ||
            s.timer.endAt > Date.now()
          )
            return s;
          const end = s.timer.endAt;
          const session: Session = {
            id: s.timer.id,
            minutes: s.timer.total / 60,
            endedAt: end,
            day: localDay(end),
            taskId: s.activeTaskId,
          };
          const sessions =
            s.timer.mode === "focus" &&
            !s.sessions.some((x) => x.id === session.id)
              ? [...s.sessions, session]
              : s.sessions;
          const mode: TimerMode =
            s.timer.mode === "focus"
              ? sessions.length % 4 === 0
                ? "long"
                : "short"
              : "focus";
          return {
            sessions,
            timer: freshTimer(mode, s.durations[mode]),
            notice: s.timer.mode === "focus" ? "focus" : "break",
          };
        });
      },
      dismissNotice: () => set({ notice: null }),
      addTask: (title, priority, estimate) => {
        if (title.trim())
          set((s) => ({
            tasks: [
              ...s.tasks,
              {
                id: uid(),
                title: title.trim().slice(0, 160),
                priority,
                estimate: clamp(estimate, 1, 480),
                completedAt: null,
              },
            ],
          }));
      },
      editTask: (id, title, priority, estimate) => {
        if (title.trim())
          set((s) => ({
            tasks: s.tasks.map((t) =>
              t.id === id
                ? {
                    ...t,
                    title: title.trim().slice(0, 160),
                    priority,
                    estimate: clamp(estimate, 1, 480),
                  }
                : t,
            ),
          }));
      },
      deleteTask: (id) => {
        // Preserve attribution if the session ended before this action.
        get().reconcile();
        set((s) => ({
          tasks: s.tasks.filter((t) => t.id !== id),
          activeTaskId: s.activeTaskId === id ? null : s.activeTaskId,
        }));
      },
      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id
              ? { ...t, completedAt: t.completedAt ? null : Date.now() }
              : t,
          ),
        })),
      reorderTask: (from, to) =>
        set((s) => {
          const tasks = [...s.tasks];
          const f = tasks.findIndex((t) => t.id === from),
            n = tasks.findIndex((t) => t.id === to);
          if (f < 0 || n < 0) return s;
          tasks.splice(n, 0, tasks.splice(f, 1)[0]);
          return { tasks };
        }),
      assignTask: (activeTaskId) => {
        get().reconcile();
        set({ activeTaskId });
      },
    }),
    {
      name: "reconnect-local-v1",
      version: 1,
      storage: createJSONStorage(() => safeStorage),
      partialize: (s) => ({
        language: s.language,
        favorites: s.favorites,
        challenge: s.challenge,
        phoneHours: s.phoneHours,
        environment: s.environment,
        volume: s.volume,
        notificationSound: s.notificationSound,
        durations: s.durations,
        timer: s.timer,
        tasks: s.tasks,
        activeTaskId: s.activeTaskId,
        sessions: s.sessions,
      }),
      merge: (persisted, current) => {
        const p = (
          persisted && typeof persisted === "object" ? persisted : {}
        ) as Partial<AppState>;
        const validTask = (t: Task) =>
          t &&
          typeof t.id === "string" &&
          typeof t.title === "string" &&
          ["low", "medium", "high"].includes(t.priority) &&
          Number.isFinite(t.estimate) &&
          (t.completedAt === null || Number.isFinite(t.completedAt));
        const validTimer =
          p.timer &&
          ["focus", "short", "long"].includes(p.timer.mode) &&
          Number.isFinite(p.timer.total) &&
          p.timer.total > 0 &&
          p.timer.total <= 10800 &&
          Number.isFinite(p.timer.remaining) &&
          p.timer.remaining >= 0 &&
          p.timer.remaining <= p.timer.total &&
          typeof p.timer.running === "boolean" &&
          typeof p.timer.id === "string" &&
          (!p.timer.running || Number.isFinite(p.timer.endAt));
        return {
          ...current,
          language: p.language === "ar" ? "ar" : "en",
          favorites: Array.isArray(p.favorites)
            ? p.favorites.filter((x) => typeof x === "string")
            : [],
          challenge: Array.isArray(p.challenge)
            ? [
                ...new Set(
                  p.challenge.filter(
                    (x) => Number.isInteger(x) && x >= 1 && x <= 7,
                  ),
                ),
              ]
            : [],
          phoneHours:
            typeof p.phoneHours === "number" && Number.isFinite(p.phoneHours)
              ? clamp(p.phoneHours, 0, 24)
              : 4,
          environment: [
            "rain",
            "forest",
            "library",
            "coffee",
            "night",
            "minimal",
          ].includes(p.environment || "")
            ? p.environment!
            : current.environment,
          volume:
            typeof p.volume === "number" && Number.isFinite(p.volume)
              ? clamp(p.volume, 0, 1)
              : current.volume,
          notificationSound: p.notificationSound === true,
          durations:
            p.durations &&
            Object.values(p.durations).length === 3 &&
            ["focus", "short", "long"].every(
              (k) =>
                Number.isInteger(p.durations?.[k as TimerMode]) &&
                p.durations![k as TimerMode] >= 1 &&
                p.durations![k as TimerMode] <= 180,
            )
              ? p.durations
              : current.durations,
          timer: validTimer ? p.timer! : current.timer,
          tasks: Array.isArray(p.tasks) ? p.tasks.filter(validTask) : [],
          activeTaskId:
            typeof p.activeTaskId === "string" ? p.activeTaskId : null,
          sessions: Array.isArray(p.sessions)
            ? p.sessions.filter(
                (x) =>
                  x &&
                  typeof x.id === "string" &&
                  Number.isFinite(x.minutes) &&
                  x.minutes > 0 &&
                  Number.isFinite(x.endedAt) &&
                  typeof x.day === "string",
              )
            : [],
        };
      },
    },
  ),
);
