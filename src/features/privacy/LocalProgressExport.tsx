import { useState } from "react";
import { Download } from "lucide-react";
import { useI18n } from "../../locales/i18n";
import { useAppStore } from "../../stores/useAppStore";

export default function LocalProgressExport() {
  const { b } = useI18n();
  const [failed, setFailed] = useState(false);

  function downloadProgress() {
    setFailed(false);
    const { tasks, sessions, favorites, challenge } = useAppStore.getState();
    const exportedAt = new Date().toISOString();
    let url: string | undefined;
    try {
      const contents = JSON.stringify(
        {
          format: "reconnect-progress",
          version: 1,
          exportedAt,
          tasks,
          sessions,
          savedResources: favorites,
          completedChallengeDays: challenge,
        },
        null,
        2,
      );
      url = URL.createObjectURL(
        new Blob([contents], { type: "application/json" }),
      );
      const link = document.createElement("a");
      link.href = url;
      link.download = "reconnect-progress-" + exportedAt.slice(0, 10) + ".json";
      document.body.append(link);
      try {
        link.click();
      } finally {
        link.remove();
      }
    } catch {
      setFailed(true);
    } finally {
      if (url) {
        const objectUrl = url;
        window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1_000);
      }
    }
  }

  return (
    <section
      className="container progress-export"
      aria-labelledby="local-progress-title"
    >
      <div>
        <h2 id="local-progress-title">
          {b("Keep a copy of your progress", "احتفظ بنسخة من تقدّمك")}
        </h2>
        <p>
          {b(
            "Download your tasks, completed focus sessions, saved resources, and challenge progress as a JSON file. The file is created on this device and nothing is uploaded.",
            "نزّل مهامك وجلسات التركيز المكتملة والمصادر المحفوظة وتقدّم التحدّي في ملف JSON. يُنشأ الملف على هذا الجهاز ولا يُرفع أي شيء.",
          )}
        </p>
      </div>
      <div>
        <button
          className="button button-outline-dark"
          type="button"
          onClick={downloadProgress}
        >
          <Download size={18} aria-hidden="true" />
          {b("Download my progress", "نزّل تقدّمي")}
        </button>
        <p role="status">
          {failed &&
            b(
              "Couldn’t create the file. Try again in another browser.",
              "تعذّر إنشاء الملف. جرّب مرة أخرى في متصفح آخر.",
            )}
        </p>
      </div>
    </section>
  );
}
