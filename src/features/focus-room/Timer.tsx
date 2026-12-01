import { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw, Settings2, Check, X } from "lucide-react";
import { remainingAt, useAppStore } from "../../stores/useAppStore";
import type { TimerMode } from "../../stores/useAppStore";
import { useI18n } from "../../locales/i18n";

let audioContext: AudioContext | undefined;
export function unlockSound() {
  try {
    audioContext ??= new AudioContext();
    void audioContext.resume();
  } catch {
    /* Audio is optional. */
  }
}
function chime() {
  if (!audioContext || audioContext.state !== "running") return;
  const ctx = audioContext;
  [523.25, 659.25, 783.99].forEach((frequency, i) => {
    const o = ctx.createOscillator(),
      g = ctx.createGain(),
      start = ctx.currentTime + i * 0.18;
    o.frequency.value = frequency;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(0.09, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, start + 0.8);
    o.connect(g).connect(ctx.destination);
    o.start(start);
    o.stop(start + 0.9);
  });
}
export function TimerBridge() {
  const reconcile = useAppStore((s) => s.reconcile);
  const notice = useAppStore((s) => s.notice);
  const sound = useAppStore((s) => s.notificationSound);
  const timer = useAppStore((s) => s.timer);
  useEffect(() => {
    reconcile();
    const tick = setInterval(reconcile, 250);
    const update = () => reconcile();
    document.addEventListener("visibilitychange", update);
    const storage = (e: StorageEvent) => {
      if (e.key === "reconnect-local-v1") void useAppStore.persist.rehydrate();
    };
    window.addEventListener("storage", storage);
    return () => {
      clearInterval(tick);
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("storage", storage);
    };
  }, [reconcile]);
  useEffect(() => {
    if (notice && sound) chime();
  }, [notice, sound]);
  useEffect(() => {
    if (!timer.running) return;
    const update = () => {
      document.title = `${formatTime(remainingAt(timer))} · RECONNECT`;
    };
    update();
    const interval = setInterval(update, 1000);
    return () => {
      clearInterval(interval);
      document.title = "RECONNECT — Less Scrolling. More Living.";
    };
  }, [timer]);
  return null;
}
export const formatTime = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
export default function Timer({ compact = false }: { compact?: boolean }) {
  const { t, b } = useI18n();
  const timer = useAppStore((s) => s.timer);
  const start = useAppStore((s) => s.startTimer);
  const pause = useAppStore((s) => s.pauseTimer);
  const reset = useAppStore((s) => s.resetTimer);
  const setMode = useAppStore((s) => s.setMode);
  const durations = useAppStore((s) => s.durations);
  const apply = useAppStore((s) => s.setDurations);
  const [now, setNow] = useState(Date.now());
  const [settings, setSettings] = useState(false);
  const [draft, setDraft] = useState(durations);
  const settingsButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);
  const remaining = remainingAt(timer, now),
    progress = remaining / timer.total;
  return (
    <div className={`timer-widget ${compact ? "timer-compact" : ""}`}>
      <div className="timer-tabs" aria-label={b("Timer mode", "نوع الجلسة")}>
        {(["focus", "short", "long"] as TimerMode[]).map((mode) => (
          <button
            key={mode}
            aria-pressed={timer.mode === mode}
            className={timer.mode === mode ? "active" : ""}
            onClick={() => setMode(mode)}
          >
            {t(mode === "focus" ? "focusMode" : mode)}
          </button>
        ))}
      </div>
      <div className="timer-face">
        <svg viewBox="0 0 280 280" aria-hidden="true">
          <circle className="timer-track" cx="140" cy="140" r="130" />
          <circle
            className="timer-progress"
            cx="140"
            cy="140"
            r="130"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={100 - progress * 100}
          />
        </svg>
        <div className="timer-digits">
          <span
            className="timer-time"
            role="timer"
            aria-label={`${Math.floor(remaining / 60)} ${b("minutes", "دقيقة")} ${remaining % 60} ${b("seconds remaining", "ثانية متبقية")}`}
          >
            {formatTime(remaining)}
          </span>
          <span>
            {timer.mode === "focus"
              ? b("One thing at a time.", "شيء واحد في كل مرة.")
              : b("A moment to breathe.", "لحظة لالتقاط أنفاسك.")}
          </span>
        </div>
      </div>
      <div className="timer-controls">
        <button className="icon-button" onClick={reset} aria-label={t("reset")}>
          <RotateCcw size={19} />
        </button>
        <button
          className="button"
          onClick={() => {
            unlockSound();
            timer.running ? pause() : start();
          }}
        >
          {timer.running ? (
            <Pause size={17} />
          ) : (
            <Play size={17} fill="currentColor" />
          )}
          {timer.running
            ? t("pause")
            : remaining < timer.total
              ? t("resume")
              : t("start")}
        </button>
        <button
          ref={settingsButton}
          className="icon-button"
          aria-label={t("settings")}
          aria-expanded={settings}
          onClick={() => {
            setDraft(durations);
            setSettings(!settings);
          }}
        >
          <Settings2 size={19} />
        </button>
      </div>
      {settings && (
        <form
          className="timer-settings"
          onSubmit={(e) => {
            e.preventDefault();
            apply(draft);
            setSettings(false);
            settingsButton.current?.focus();
          }}
        >
          <div className="row-between">
            <h3>{t("settings")}</h3>
            <button
              type="button"
              className="icon-button"
              aria-label={t("close")}
              onClick={() => {
                setSettings(false);
                settingsButton.current?.focus();
              }}
            >
              <X size={18} />
            </button>
          </div>
          <p>
            {b(
              "Applying settings resets the current timer.",
              "حفظ الإعدادات يعيد ضبط المؤقت الحالي.",
            )}
          </p>
          <div className="duration-fields">
            {(["focus", "short", "long"] as TimerMode[]).map((mode) => (
              <label key={mode}>
                {t(mode === "focus" ? "focusMode" : mode)}
                <input
                  type="number"
                  min="1"
                  max="180"
                  required
                  value={draft[mode]}
                  onChange={(e) =>
                    setDraft({ ...draft, [mode]: Number(e.target.value) })
                  }
                />
              </label>
            ))}
          </div>
          <button className="button small" type="submit">
            <Check size={16} />
            {t("apply")}
          </button>
        </form>
      )}
    </div>
  );
}
