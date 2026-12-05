import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { useAppStore, initialDurations, remainingAt } from "./useAppStore";
import { localDay } from "../utils/storage";
import { calculateBalance } from "../features/digital-balance/BalanceCalculator";
beforeEach(() => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-12-01T12:00:00Z"));
  useAppStore.setState({
    sessions: [],
    tasks: [],
    challenge: [],
    activeTaskId: null,
    notice: null,
    durations: initialDurations,
  });
  useAppStore.getState().setMode("focus");
});
afterEach(() => vi.useRealTimers());
describe("timestamp-based focus sessions", () => {
  it("keeps correct time when intervals never run and on refresh", () => {
    useAppStore.getState().startTimer();
    const saved = JSON.parse(JSON.stringify(useAppStore.getState().timer));
    vi.setSystemTime(Date.now() + 71_000);
    expect(remainingAt(saved)).toBe(1429);
    useAppStore.setState({ timer: saved });
    expect(remainingAt(useAppStore.getState().timer)).toBe(1429);
  });
  it("does not extend a running session on duplicate start", () => {
    const { startTimer, reconcile } = useAppStore.getState();
    startTimer();
    const endAt = useAppStore.getState().timer.endAt!;
    vi.setSystemTime(Date.now() + 30_000);
    startTimer();
    expect(useAppStore.getState().timer.endAt).toBe(endAt);
    expect(remainingAt(useAppStore.getState().timer)).toBe(1470);
    vi.setSystemTime(endAt);
    startTimer();
    reconcile();
    expect(useAppStore.getState().sessions[0]?.endedAt).toBe(endAt);
  });
  it("pauses and resumes without counting time spent paused", () => {
    useAppStore.getState().startTimer();
    vi.setSystemTime(Date.now() + 30_000);
    useAppStore.getState().pauseTimer();
    expect(useAppStore.getState().timer.remaining).toBe(1470);
    vi.setSystemTime(Date.now() + 100_000);
    expect(remainingAt(useAppStore.getState().timer)).toBe(1470);
    useAppStore.getState().startTimer();
    vi.setSystemTime(Date.now() + 10_000);
    expect(remainingAt(useAppStore.getState().timer)).toBe(1460);
  });
  it("records one completed session with its original end date even after a long inactive tab", () => {
    useAppStore.getState().startTimer();
    const endAt = useAppStore.getState().timer.endAt!;
    vi.setSystemTime(Date.now() + 48 * 60 * 60 * 1000);
    useAppStore.getState().reconcile();
    useAppStore.getState().reconcile();
    const s = useAppStore.getState();
    expect(s.sessions).toHaveLength(1);
    expect(s.sessions[0]).toMatchObject({
      minutes: 25,
      endedAt: endAt,
      day: localDay(endAt),
    });
    expect(s.timer.mode).toBe("short");
    expect(s.timer.running).toBe(false);
  });
  it.each(["reset", "switch mode", "apply settings"] as const)(
    "records elapsed focus before a delayed %s action",
    (action) => {
      const store = useAppStore.getState();
      store.startTimer();
      const { id, endAt } = useAppStore.getState().timer;
      vi.setSystemTime(endAt! + 250);
      if (action === "reset") store.resetTimer();
      if (action === "switch mode") store.setMode("long");
      if (action === "apply settings")
        store.setDurations({ focus: 30, short: 7, long: 15 });
      store.reconcile();
      const { sessions, timer } = useAppStore.getState();
      expect(sessions).toMatchObject([{ id, endedAt: endAt, minutes: 25 }]);
      expect(timer.running).toBe(false);
      expect(timer.mode).toBe(action === "switch mode" ? "long" : "short");
    },
  );
  it.each(["assign", "delete"] as const)(
    "preserves completed session attribution before a delayed task %s",
    (action) => {
      const store = useAppStore.getState();
      store.addTask("First task", "medium", 25);
      store.addTask("Next task", "medium", 25);
      const [first, next] = useAppStore.getState().tasks;
      store.assignTask(first.id);
      store.startTimer();
      vi.setSystemTime(useAppStore.getState().timer.endAt!);
      if (action === "assign") store.assignTask(next.id);
      else store.deleteTask(first.id);
      store.reconcile();
      const state = useAppStore.getState();
      expect(state.sessions).toMatchObject([{ taskId: first.id }]);
      expect(state.activeTaskId).toBe(action === "assign" ? next.id : null);
    },
  );
  it("uses a long break after every fourth completed focus session", () => {
    for (let i = 0; i < 4; i++) {
      useAppStore.getState().setMode("focus");
      useAppStore.getState().startTimer();
      vi.setSystemTime(Date.now() + 25 * 60 * 1000);
      useAppStore.getState().reconcile();
    }
    expect(useAppStore.getState().sessions).toHaveLength(4);
    expect(useAppStore.getState().timer.mode).toBe("long");
  });
  it("does not count breaks as focused minutes", () => {
    useAppStore.getState().setMode("short");
    useAppStore.getState().startTimer();
    vi.setSystemTime(Date.now() + 5 * 60 * 1000);
    useAppStore.getState().reconcile();
    expect(useAppStore.getState().sessions).toHaveLength(0);
    expect(useAppStore.getState().timer.mode).toBe("focus");
  });
  it("cancels a session on reset and applies bounded custom settings", () => {
    useAppStore.getState().startTimer();
    useAppStore.getState().resetTimer();
    expect(useAppStore.getState().timer.running).toBe(false);
    expect(useAppStore.getState().timer.remaining).toBe(1500);
    useAppStore.getState().setDurations({ focus: 200, short: 0, long: 10 });
    expect(useAppStore.getState().durations).toEqual({
      focus: 180,
      short: 5,
      long: 10,
    });
  });
});
describe("tasks and challenges", () => {
  it("creates, edits, reorders, assigns, completes and removes tasks", () => {
    const s = useAppStore.getState();
    s.addTask("  Learn React  ", "high", 25);
    s.addTask("Read", "low", 10);
    const [a, b] = useAppStore.getState().tasks;
    s.editTask(a.id, "Learn TypeScript", "medium", 30);
    s.reorderTask(a.id, b.id);
    expect(useAppStore.getState().tasks[1].title).toBe("Learn TypeScript");
    s.assignTask(a.id);
    s.toggleTask(a.id);
    expect(useAppStore.getState().tasks[1].completedAt).toBe(Date.now());
    s.deleteTask(a.id);
    expect(useAppStore.getState().activeTaskId).toBeNull();
    expect(useAppStore.getState().tasks).toHaveLength(1);
  });
  it("supports independent completion, undo and restart without deleting focus history", () => {
    const s = useAppStore.getState();
    s.toggleDay(7);
    s.toggleDay(1);
    s.toggleDay(7);
    expect(useAppStore.getState().challenge).toEqual([1]);
    s.restartChallenge();
    expect(useAppStore.getState().challenge).toEqual([]);
  });
});
describe("honest screen-time arithmetic", () => {
  it("calculates daily, weekly, 30-day and annual totals", () => {
    expect(calculateBalance(4, 60)).toEqual({
      daily: 4,
      weekly: 28,
      monthly: 120,
      annual: 1460,
      days: 1460 / 24,
      percentage: (4 / 24) * 100,
      savedHours: 365,
      savedDays: 365 / 24,
      newDaily: 3,
    });
  });
  it("never reclaims more than a person uses", () => {
    expect(calculateBalance(0.5, 90).savedHours).toBe(182.5);
    expect(calculateBalance(0, 90).newDaily).toBe(0);
    expect(calculateBalance(30, 30).daily).toBe(24);
  });
});
