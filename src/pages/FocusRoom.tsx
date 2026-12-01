import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  Leaf,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Expand,
  Minimize,
  X,
  Bell,
  BellOff,
  Target,
  Check,
} from "lucide-react";
import Timer, { unlockSound } from "../features/focus-room/Timer";
import TaskManager from "../features/task-manager/TaskManager";
import { useAppStore } from "../stores/useAppStore";
import type { Environment } from "../stores/useAppStore";
import { useI18n } from "../locales/i18n";
const FocusStats = lazy(() => import("../features/focus-room/FocusStats"));
const environments: {
  id: Environment;
  en: string;
  ar: string;
  image: string;
}[] = [
  { id: "rain", en: "Rainy window", ar: "نافذة ممطرة", image: "rain-window" },
  { id: "forest", en: "Forest", ar: "الغابة", image: "forest" },
  { id: "library", en: "Cozy library", ar: "مكتبة دافئة", image: "library" },
  { id: "coffee", en: "Coffee shop", ar: "مقهى", image: "coffee" },
  { id: "night", en: "Night study", ar: "دراسة ليلية", image: "night" },
  { id: "minimal", en: "Minimal space", ar: "مساحة بسيطة", image: "minimal" },
];
export default function FocusRoom() {
  const { b, t } = useI18n();
  const env = useAppStore((s) => s.environment),
    setEnv = useAppStore((s) => s.setEnvironment),
    volume = useAppStore((s) => s.volume),
    setVolume = useAppStore((s) => s.setVolume),
    sound = useAppStore((s) => s.notificationSound),
    toggleSound = useAppStore((s) => s.toggleSound),
    notice = useAppStore((s) => s.notice),
    dismiss = useAppStore((s) => s.dismissNotice);
  const active = useAppStore((s) =>
    s.tasks.find((t) => t.id === s.activeTaskId && !t.completedAt),
  );
  const [playing, setPlaying] = useState(false),
    [zen, setZen] = useState(false),
    [audioError, setAudioError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null),
    workspace = useRef<HTMLDivElement>(null),
    lastVolume = useRef(0.35),
    requestedFullscreen = useRef(false),
    zenExit = useRef<HTMLButtonElement>(null),
    zenButton = useRef<HTMLButtonElement>(null);
  const environment = environments.find((e) => e.id === env)!;
  useEffect(() => {
    if (audio.current) {
      audio.current.volume = volume;
      if (playing) {
        void audio.current.play().catch(() => {
          setPlaying(false);
          setAudioError(true);
        });
      } else audio.current.pause();
    }
  }, [playing, env, volume]);
  useEffect(() => {
    document.body.classList.toggle("is-zen", zen);
    if (zen) zenExit.current?.focus();
    return () => {
      document.body.classList.remove("is-zen");
      if (zen) zenButton.current?.focus();
    };
  }, [zen]);
  const leaveZen = () => {
    setZen(false);
    requestedFullscreen.current = false;
    if (document.fullscreenElement)
      void document.exitFullscreen().catch(() => {});
    zenButton.current?.focus();
  };
  useEffect(() => {
    const handleFullscreen = () => {
      if (!document.fullscreenElement && requestedFullscreen.current) {
        requestedFullscreen.current = false;
        setZen(false);
        zenButton.current?.focus();
      }
    };
    const handleKeys = (e: KeyboardEvent) => {
      if (!zen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        leaveZen();
        return;
      }
      if (e.key !== "Tab" || !workspace.current) return;
      const controls = [
        ...workspace.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter(
        (element) =>
          element.getClientRects().length > 0 &&
          getComputedStyle(element).visibility !== "hidden",
      );
      const first = controls[0],
        last = controls.at(-1);
      const outside = !workspace.current.contains(document.activeElement);
      if (e.shiftKey && (document.activeElement === first || outside)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (document.activeElement === last || outside)) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("fullscreenchange", handleFullscreen);
    document.addEventListener("keydown", handleKeys);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreen);
      document.removeEventListener("keydown", handleKeys);
    };
  }, [zen]);
  return (
    <div className="focus-page">
      <section className="focus-heading container">
        <div>
          <Leaf size={22} />
          <h1>{b("A little space to focus.", "مساحة صغيرة للتركيز.")}</h1>
          <p>
            {b(
              "Take a breath. Choose an intention. Begin where you are.",
              "خذ نفسًا. اختر مهمة. ابدأ من حيث أنت.",
            )}
          </p>
        </div>
        <button
          ref={zenButton}
          className="zen-trigger"
          onClick={() => {
            setZen(true);
            if (workspace.current?.requestFullscreen)
              void workspace.current
                .requestFullscreen()
                .then(() => {
                  requestedFullscreen.current = true;
                  zenExit.current?.focus();
                })
                .catch(() => {});
          }}
        >
          <Expand size={17} />
          {b("Zen mode", "وضع الصفاء")}
        </button>
      </section>
      <div className="container">
        <div
          ref={workspace}
          role={zen ? "dialog" : undefined}
          aria-modal={zen ? true : undefined}
          aria-label={zen ? b("Focus workspace", "مساحة التركيز") : undefined}
          className={`focus-workspace ${zen ? "zen-workspace" : ""}`}
          style={{
            backgroundImage: `linear-gradient(90deg,rgba(15,32,23,.86),rgba(15,32,23,.55)),url(/images/${environment.image}.webp)`,
          }}
        >
          {zen && (
            <button
              ref={zenExit}
              className="zen-exit icon-button"
              onClick={leaveZen}
              aria-label={b("Exit Zen mode", "الخروج من وضع الصفاء")}
            >
              <Minimize size={21} />
            </button>
          )}
          <div className="focus-timer-panel">
            <div className="environment-current">
              <Leaf size={15} />
              {b(environment.en, environment.ar)}
            </div>
            <Timer />
            <div className="active-intention">
              <Target size={16} />
              <span>
                {active
                  ? active.title
                  : b(
                      "Your next chapter starts here.",
                      "فصلك القادم يبدأ هنا.",
                    )}
              </span>
            </div>
            <div className="ambient-player">
              <button
                className="icon-button"
                aria-label={
                  playing
                    ? b("Pause ambient audio", "إيقاف الصوت المحيط")
                    : b("Play ambient audio", "تشغيل الصوت المحيط")
                }
                aria-pressed={playing}
                onClick={() => {
                  setAudioError(false);
                  setPlaying(!playing);
                }}
              >
                {playing ? <Pause size={16} /> : <Play size={16} />}
              </button>
              <button
                className="icon-button"
                aria-label={
                  volume
                    ? b("Mute audio", "كتم الصوت")
                    : b("Unmute audio", "إلغاء كتم الصوت")
                }
                onClick={() => {
                  if (volume) {
                    lastVolume.current = volume;
                    setVolume(0);
                  } else setVolume(lastVolume.current || 0.35);
                }}
              >
                {volume ? <Volume2 size={17} /> : <VolumeX size={17} />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                aria-label={b("Ambient volume", "مستوى الصوت المحيط")}
              />
              <button
                className="icon-button"
                aria-label={b("Session completion sound", "صوت إكمال الجلسة")}
                aria-pressed={sound}
                onClick={() => {
                  unlockSound();
                  toggleSound();
                }}
              >
                {sound ? <Bell size={17} /> : <BellOff size={17} />}
              </button>
            </div>
            {audioError && (
              <p role="status">
                {b(
                  "Sound couldn’t start. Try the play button again.",
                  "تعذر تشغيل الصوت. جرب زر التشغيل مجددًا.",
                )}
              </p>
            )}
            <audio ref={audio} src={`/audio/${env}.wav`} loop preload="none" />
          </div>
          <div className="focus-tasks-panel">
            <TaskManager />
          </div>
        </div>
        <section className="environment-selector">
          <div className="row-between">
            <h2>
              {b("Find your somewhere peaceful.", "اعثر على مكانك الهادئ.")}
            </h2>
            <span>
              {b("Original synthesized soundscapes", "مشاهد صوتية مركبة أصلية")}
            </span>
          </div>
          <div className="environment-options">
            {environments.map((e) => (
              <button
                key={e.id}
                className={env === e.id ? "selected" : ""}
                aria-pressed={env === e.id}
                onClick={() => setEnv(e.id)}
                style={{
                  backgroundImage: `linear-gradient(0deg,rgba(10,24,16,.8),rgba(10,24,16,.08)),url(/images/${e.image}.webp)`,
                }}
              >
                <span>{b(e.en, e.ar)}</span>
                {env === e.id && <Check size={16} />}
              </button>
            ))}
          </div>
        </section>
        <Suspense
          fallback={<p>{b("Preparing your activity…", "جارٍ إعداد نشاطك…")}</p>}
        >
          <FocusStats />
        </Suspense>
        <p className="focus-privacy">
          {t("privacy")}{" "}
          {b(
            "Audio starts only when you press play.",
            "لا يبدأ الصوت إلا عند الضغط على التشغيل.",
          )}
        </p>
      </div>
      {notice && (
        <div className="session-notice" role="status">
          <Leaf size={24} />
          <div>
            <strong>
              {notice === "focus"
                ? b("A little progress, made.", "تقدم صغير أُنجز.")
                : b("A fresh start is waiting.", "بداية جديدة تنتظرك.")}
            </strong>
            <p>
              {notice === "focus"
                ? b(
                    "Your focus session is saved. Take a gentle break, then start when you’re ready.",
                    "حُفظت جلسة تركيزك. خذ استراحة وابدأ عندما تكون جاهزًا.",
                  )
                : b(
                    "Your break is complete. Start your next focus session whenever you like.",
                    "انتهت الاستراحة. ابدأ جلسة التركيز التالية متى شئت.",
                  )}
            </p>
          </div>
          <button
            className="icon-button"
            onClick={dismiss}
            aria-label={t("close")}
          >
            <X size={19} />
          </button>
        </div>
      )}
    </div>
  );
}
