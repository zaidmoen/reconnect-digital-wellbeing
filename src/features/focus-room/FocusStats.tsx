import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useAppStore } from "../../stores/useAppStore";
import { useI18n } from "../../locales/i18n";
import { localDay } from "../../utils/storage";
export default function FocusStats() {
  const { b, ar } = useI18n();
  const sessions = useAppStore((s) => s.sessions);
  const tasks = useAppStore((s) => s.tasks);
  const data = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - 6 + i);
    const day = localDay(date.getTime());
    return {
      day: date.toLocaleDateString(ar ? "ar" : "en", { weekday: "short" }),
      minutes: sessions
        .filter((s) => s.day === day)
        .reduce((sum, s) => sum + s.minutes, 0),
    };
  });
  const total = sessions.reduce((sum, s) => sum + s.minutes, 0);
  const today = sessions
    .filter((s) => s.day === localDay())
    .reduce((sum, s) => sum + s.minutes, 0);
  return (
    <section className="focus-stats" aria-labelledby="stats-title">
      <div className="section-heading">
        <h2 id="stats-title">
          {b("The time you made for yourself.", "الوقت الذي خصصته لنفسك.")}
        </h2>
        <p>
          {b(
            "Your real activity, quietly recorded on this device.",
            "نشاطك الفعلي محفوظ بهدوء على هذا الجهاز.",
          )}
        </p>
      </div>
      <div className="stats-grid">
        <div className="stats-numbers">
          <div>
            <strong>{Math.round(total)}</strong>
            <span>
              {b("focused minutes, all time", "دقائق التركيز الإجمالية")}
            </span>
          </div>
          <div>
            <strong>{sessions.length}</strong>
            <span>{b("completed focus sessions", "جلسات تركيز مكتملة")}</span>
          </div>
          <div>
            <strong>{tasks.filter((t) => t.completedAt).length}</strong>
            <span>{b("completed intentions", "مهام مكتملة")}</span>
          </div>
          <div>
            <strong>{Math.round(today)}</strong>
            <span>{b("focused minutes today", "دقائق التركيز اليوم")}</span>
          </div>
        </div>
        <div className="weekly-chart">
          <h3>{b("Your week, at your pace.", "أسبوعك بإيقاعك الخاص.")}</h3>
          <div
            className="chart-area"
            role="img"
            dir="ltr"
            aria-label={data
              .map((d) => `${d.day}: ${d.minutes} ${b("minutes", "دقيقة")}`)
              .join(", ")}
          >
            <ResponsiveContainer width="100%" height={180}>
              <BarChart
                data={data}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
                accessibilityLayer
              >
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#526454", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#526454", fontSize: 12 }}
                />
                <Tooltip
                  cursor={{ fill: "#e7ecdd" }}
                  contentStyle={{
                    background: "#f5f2e8",
                    border: 0,
                    borderRadius: 8,
                  }}
                  formatter={(v) => [v, b("Minutes", "دقائق")]}
                />
                <Bar
                  dataKey="minutes"
                  fill="#637f56"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          {!sessions.length && (
            <p className="quiet-note">
              {b(
                "Your first finished focus session will grow here.",
                "ستظهر هنا جلسة تركيزك الأولى بعد إكمالها.",
              )}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
