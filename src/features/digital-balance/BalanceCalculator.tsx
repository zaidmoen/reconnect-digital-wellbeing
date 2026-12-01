import { useState } from "react";
import { Clock3, BookOpen, Footprints, Coffee } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useI18n } from "../../locales/i18n";
import { useAppStore } from "../../stores/useAppStore";
export const calculateBalance = (hours: number, reduction: number) => {
  const daily = Math.min(24, Math.max(0, hours));
  const saved = Math.min(daily * 60, Math.max(0, reduction));
  return {
    daily,
    weekly: daily * 7,
    monthly: daily * 30,
    annual: daily * 365,
    days: (daily * 365) / 24,
    percentage: (daily / 24) * 100,
    savedHours: (saved * 365) / 60,
    savedDays: (saved * 365) / 60 / 24,
    newDaily: daily - saved / 60,
  };
};
export default function BalanceCalculator({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { b } = useI18n();
  const hours = useAppStore((s) => s.phoneHours);
  const setHours = useAppStore((s) => s.setPhoneHours);
  const [reduction, setReduction] = useState(60);
  const reducedMotion = useReducedMotion();
  const r = calculateBalance(hours, reduction);
  const fmt = (n: number) =>
    n.toLocaleString(undefined, { maximumFractionDigits: 1 });
  return (
    <div className={`balance-calculator ${compact ? "compact" : ""}`}>
      <div className="balance-input">
        <h3>{b("An honest estimate is enough.", "تقدير بسيط يكفي.")}</h3>
        <label htmlFor={compact ? "home-hours" : "balance-hours"}>
          {b(
            "How much time do you spend on your phone each day?",
            "كم من الوقت تقضيه على هاتفك كل يوم؟",
          )}
        </label>
        <div className="hours-value">
          <input
            id={compact ? "home-hours" : "balance-hours"}
            aria-label={b(
              "Daily phone usage in hours",
              "الاستخدام اليومي للهاتف بالساعات",
            )}
            type="number"
            min="0"
            max="24"
            step="0.25"
            value={hours}
            onChange={(e) => setHours(Number(e.target.value) || 0)}
          />
          <span>{b("hours / day", "ساعة / يوم")}</span>
        </div>
        <input
          className="range"
          aria-label={b("Adjust daily hours", "عدّل الساعات اليومية")}
          type="range"
          min="0"
          max="24"
          step="0.25"
          value={hours}
          onChange={(e) => setHours(Number(e.target.value))}
        />
        <div className="range-labels">
          <span>0 {b("hours", "ساعة")}</span>
          <span>24 {b("hours", "ساعة")}</span>
        </div>
        <p className="quiet-note">
          {b(
            "An estimate, not a judgment. Only you know what that time means.",
            "تقدير لا حكم. أنت وحدك تعرف ما يعنيه هذا الوقت.",
          )}
        </p>
      </div>
      <div className="balance-results">
        <div className="balance-main-result">
          <Clock3 size={24} strokeWidth={1.3} />
          <div>
            <motion.strong
              key={hours}
              initial={reducedMotion ? false : { opacity: 0.6, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {fmt(r.days)}
            </motion.strong>
            <span>{b("full days a year", "يومًا كاملًا في السنة")}</span>
          </div>
          <p>
            {b("at your current daily estimate", "وفق تقديرك اليومي الحالي")}
          </p>
        </div>
        <div
          className="time-ribbon"
          role="img"
          aria-label={`${fmt(r.percentage)}% ${b("of a day on your phone", "من اليوم على الهاتف")}`}
        >
          <span style={{ transform: `scaleX(${r.percentage / 100})` }} />
        </div>
        <div className="balance-breakdown">
          <span>
            <strong>{fmt(r.weekly)}</strong>
            {b("hours / week", "ساعة / أسبوع")}
          </span>
          <span>
            <strong>{fmt(r.monthly)}</strong>
            {b("hours / 30 days", "ساعة / ٣٠ يومًا")}
          </span>
          <span>
            <strong>{fmt(r.annual)}</strong>
            {b("hours / year", "ساعة / سنة")}
          </span>
        </div>
        {!compact && (
          <p>
            {fmt(r.percentage)}%{" "}
            {b(
              "of each 24-hour day. A year is calculated as 365 days.",
              "من كل يوم ذي ٢٤ ساعة. تُحسب السنة على أساس ٣٦٥ يومًا.",
            )}
          </p>
        )}
      </div>
      <div className="reclaim">
        <div>
          <h3>{b("What if you reclaimed…", "ماذا لو استعدت…")}</h3>
          <div className="segment-control">
            {[30, 60, 90].map((m) => (
              <button
                key={m}
                aria-pressed={reduction === m}
                className={reduction === m ? "active" : ""}
                onClick={() => setReduction(m)}
              >
                {m} {b("min / day", "دقيقة / يوم")}
              </button>
            ))}
          </div>
        </div>
        <p className="reclaim-result">
          <strong>
            {fmt(r.savedHours)} {b("hours", "ساعة")}
          </strong>
          <span>
            {b("a year, back in your hands.", "في السنة، تعود بين يديك.")}
          </span>
        </p>
      </div>
      {!compact && (
        <div className="reclaimed-options">
          <p>
            {b(
              `That’s ${fmt(r.savedDays)} full days. Your new estimate would be ${fmt(r.newDaily)} hours a day. Try spending some of it on:`,
              `أي ${fmt(r.savedDays)} يومًا كاملًا. يصبح تقديرك الجديد ${fmt(r.newDaily)} ساعة يوميًا. جرب تخصيص بعضها لـ:`,
            )}
          </p>
          <span>
            <BookOpen size={18} />
            {b("A chapter of a book", "فصل من كتاب")}
          </span>
          <span>
            <Footprints size={18} />
            {b("A walk around the block", "جولة مشي قصيرة")}
          </span>
          <span>
            <Coffee size={18} />
            {b("An unhurried conversation", "محادثة دون استعجال")}
          </span>
        </div>
      )}
    </div>
  );
}
