import { useState } from "react";
import {
  BellOff,
  Utensils,
  Target,
  Footprints,
  Heart,
  BookOpen,
  Leaf,
  Check,
  RotateCcw,
  Clock3,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { challenges } from "../data/challenges";
import { useI18n } from "../locales/i18n";
import { useAppStore } from "../stores/useAppStore";
import { PageIntro, ButtonLink } from "../components/ui";
const icons = [BellOff, Utensils, Target, Footprints, Heart, BookOpen, Leaf];
export default function Challenge() {
  const { t, b } = useI18n();
  const done = useAppStore((s) => s.challenge);
  const toggle = useAppStore((s) => s.toggleDay);
  const restart = useAppStore((s) => s.restartChallenge);
  const [confirm, setConfirm] = useState(false);
  const reduced = useReducedMotion();
  return (
    <>
      <PageIntro
        title="Seven days. A little more present."
        titleAr="سبعة أيام. حضور أكبر."
        description="Small invitations to make room for life. Go in any order, take your time, and keep what works for you."
        descriptionAr="دعوات صغيرة لإفساح المجال للحياة. اختر أي ترتيب وخذ وقتك واحتفظ بما يناسبك."
      />
      <section className="container challenge-content">
        <div className="challenge-progress">
          <div>
            <Leaf size={25} />
            <p>
              <strong>{done.length} / 7</strong>{" "}
              {b("small steps taken", "خطوات صغيرة أنجزتها")}
            </p>
          </div>
          <div
            className="seven-progress"
            role="img"
            aria-label={`${done.length}/7`}
          >
            {challenges.map((c) => (
              <span
                key={c.day}
                className={done.includes(c.day) ? "complete" : ""}
              />
            ))}
          </div>
          <p>{t("privacy")}</p>
        </div>
        {done.length === 7 && (
          <motion.div
            className="celebration"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
          >
            <Leaf size={46} />
            <h2>
              {b("Look at the space you made.", "انظر للمساحة التي صنعتها.")}
            </h2>
            <p>
              {b(
                "You explored all seven invitations. Keep the ones that made your days feel more like your own.",
                "جربت الدعوات السبع. احتفظ بما جعل أيامك أقرب لما تريد.",
              )}
            </p>
          </motion.div>
        )}
        <div className="challenge-days">
          {challenges.map((c, i) => {
            const Icon = icons[i],
              complete = done.includes(c.day);
            return (
              <article
                className={`challenge-day ${complete ? "is-complete" : ""}`}
                key={c.day}
              >
                <div className="challenge-day-number">
                  <span>
                    {t("day")} {c.day}
                  </span>
                  <Icon size={31} strokeWidth={1.4} />
                </div>
                <div className="challenge-day-copy">
                  <h2>{b(c.title, c.ar)}</h2>
                  <p>{b(c.description, c.descriptionAr)}</p>
                  <details>
                    <summary>
                      {b("A simple way to try it", "طريقة بسيطة لتجربتها")}
                    </summary>
                    <p>{b(c.action, c.actionAr)}</p>
                    {c.day === 3 && (
                      <ButtonLink to="/focus-room">{t("enter")}</ButtonLink>
                    )}
                    {c.day === 6 && (
                      <ButtonLink to="/learning-hub">{t("explore")}</ButtonLink>
                    )}
                  </details>
                </div>
                <div className="challenge-day-action">
                  <span>
                    <Clock3 size={14} />
                    {b(c.time, c.timeAr)}
                  </span>
                  <button
                    className={`button small ${complete ? "completed-button" : "button-outline-dark"}`}
                    aria-pressed={complete}
                    onClick={() => toggle(c.day)}
                  >
                    {complete ? (
                      <Check size={17} />
                    ) : (
                      <span className="empty-check" />
                    )}
                    {complete
                      ? b("I made time", "خصصت وقتًا")
                      : b("Mark as complete", "تم الإنجاز")}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        <div className="challenge-reset">
          {confirm ? (
            <>
              <p>
                {b(
                  "Clear these seven steps and begin again? Your tasks and focus history will stay.",
                  "هل تريد مسح تقدم التحدي والبدء مجددًا؟ ستبقى مهامك وسجل تركيزك.",
                )}
              </p>
              <button
                className="text-link"
                onClick={() => {
                  restart();
                  setConfirm(false);
                }}
              >
                {b("Yes, begin again", "نعم، ابدأ مجددًا")}
              </button>
              <button className="text-link" onClick={() => setConfirm(false)}>
                {b("Keep my progress", "احتفظ بتقدمي")}
              </button>
            </>
          ) : (
            <button
              className="text-link"
              onClick={() => setConfirm(true)}
              disabled={!done.length}
            >
              <RotateCcw size={16} />
              {b("Begin again, whenever you like", "ابدأ مجددًا متى شئت")}
            </button>
          )}
        </div>
      </section>
    </>
  );
}
