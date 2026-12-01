import { useMemo, useState } from "react";
import {
  Bookmark,
  Search,
  SlidersHorizontal,
  Check,
  Users,
  Sparkles,
} from "lucide-react";
import { resources, categoryLabels, learningPaths } from "../data/resources";
import type { Hub } from "../data/resources";
import { PageIntro, ExternalLink, Empty } from "../components/ui";
import { useI18n } from "../locales/i18n";
import { useAppStore } from "../stores/useAppStore";

const intros = {
  study: {
    title: "Good company. Better focus.",
    ar: "رفقة طيبة. تركيز أفضل.",
    description:
      "Find a space to show up, share an intention, and make a little progress together.",
    descriptionAr: "اعثر على مساحة للحضور ومشاركة هدفك وتحقيق التقدم معًا.",
    image: "study",
  },
  language: {
    title: "A new language. A wider world.",
    ar: "لغة جديدة. عالم أوسع.",
    description:
      "Turn a few spare minutes into a real conversation, a new word, or a little more confidence.",
    descriptionAr:
      "حوّل دقائق فراغك إلى محادثة حقيقية أو كلمة جديدة أو ثقة أكبر.",
    image: "language",
  },
  learning: {
    title: "Follow your curiosity.",
    ar: "اتبع فضولك.",
    description:
      "Thoughtful places to learn something that stays with you. Choose a direction and take your first step.",
    descriptionAr:
      "مساحات مفيدة لتعلم ما يبقى معك. اختر اتجاهًا وخذ خطوتك الأولى.",
    image: "learning",
  },
};
export default function ResourceDirectory({ hub }: { hub: Hub }) {
  const { t, b, ar } = useI18n();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [saved, setSaved] = useState(false);
  const [cost, setCost] = useState("all");
  const favorites = useAppStore((s) => s.favorites);
  const toggle = useAppStore((s) => s.toggleFavorite);
  const intro = intros[hub];
  const list = resources.filter((r) => r.hub === hub);
  const categories = [...new Set(list.flatMap((r) => r.categories))];
  const filtered = useMemo(
    () =>
      list.filter(
        (r) =>
          (!saved || favorites.includes(r.id)) &&
          (category === "All" || r.categories.includes(category)) &&
          (cost === "all" || r.cost === cost) &&
          `${r.name} ${r.description} ${r.descriptionAr} ${r.categories.join(" ")} ${r.categories.map((c) => categoryLabels[c]).join(" ")}`
            .toLocaleLowerCase()
            .includes(query.toLocaleLowerCase().trim()),
      ),
    [list, saved, favorites, category, cost, query],
  );
  return (
    <>
      <PageIntro
        title={intro.title}
        titleAr={intro.ar}
        description={intro.description}
        descriptionAr={intro.descriptionAr}
        image={intro.image}
      />
      <section className="container directory-section">
        <div className="directory-toolbar">
          <label className="search-box">
            <Search size={20} />
            <span className="sr-only">{t("search")}</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("search")}
              type="search"
            />
          </label>
          <label className="cost-filter">
            <SlidersHorizontal size={18} />
            <span className="sr-only">
              {b("Filter by price", "تصفية حسب السعر")}
            </span>
            <select value={cost} onChange={(e) => setCost(e.target.value)}>
              <option value="all">
                {b("All access types", "كل خيارات الوصول")}
              </option>
              <option value="free">{t("free")}</option>
              <option value="freemium">{t("freemium")}</option>
              <option value="paid">{t("paid")}</option>
            </select>
          </label>
          <button
            className={`saved-button ${saved ? "active" : ""}`}
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          >
            <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
            {t("saved")}{" "}
            <span>{list.filter((r) => favorites.includes(r.id)).length}</span>
          </button>
        </div>
        <div
          className="category-filters"
          aria-label={b("Resource categories", "فئات المصادر")}
        >
          {["All", ...categories].map((c) => (
            <button
              key={c}
              className={category === c ? "active" : ""}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c === "All" ? t("all") : ar ? categoryLabels[c] : c}
            </button>
          ))}
        </div>
        <div className="directory-meta">
          <p aria-live="polite">
            {filtered.length}{" "}
            {b("thoughtfully chosen resources", "مصادر مختارة بعناية")}
          </p>
          <span>
            {b(
              "Official links · checked December 2026",
              "روابط رسمية · روجعت في ديسمبر ٢٠٢٦",
            )}
          </span>
        </div>
        {!filtered.length ? (
          <Empty>
            {saved
              ? b(
                  "Save a resource with the bookmark to find it here.",
                  "احفظ مصدرًا باستخدام العلامة ليظهر هنا.",
                )
              : b(
                  "Try a different word or a broader category.",
                  "جرب كلمة أخرى أو فئة أوسع.",
                )}
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setSaved(false);
                setCost("all");
              }}
            >
              {t("clear")}
            </button>
          </Empty>
        ) : (
          <div className="resource-list">
            {filtered.map((r) => (
              <article className="resource-item" key={r.id}>
                <div className="resource-top">
                  <span
                    className="resource-monogram"
                    style={{ background: r.color }}
                    aria-hidden="true"
                  >
                    {r.monogram}
                  </span>
                  <div>
                    <h2>{r.name}</h2>
                    <span className="cost-label">
                      {r.cost === "free" && <Check size={13} />} {t(r.cost)}
                    </span>
                  </div>
                  <button
                    className="icon-button bookmark-button"
                    aria-label={`${favorites.includes(r.id) ? t("unsave") : t("save")}: ${r.name}`}
                    aria-pressed={favorites.includes(r.id)}
                    onClick={() => toggle(r.id)}
                  >
                    <Bookmark
                      size={21}
                      fill={favorites.includes(r.id) ? "currentColor" : "none"}
                    />
                  </button>
                </div>
                <p>{ar ? r.descriptionAr : r.description}</p>
                <div className="resource-tags">
                  {r.categories.map((c) => (
                    <span key={c}>{ar ? categoryLabels[c] : c}</span>
                  ))}
                  {r.recommended && (
                    <span className="recommended">
                      <Sparkles size={12} />
                      {b("A good place to start", "بداية جيدة")}
                    </span>
                  )}
                </div>
                <div className="resource-bottom">
                  <ExternalLink href={r.url} className="text-link">
                    {t("visit")}
                  </ExternalLink>
                  {r.discord && (
                    <ExternalLink href={r.discord} className="discord-link">
                      <Users size={15} />
                      Discord
                    </ExternalLink>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
        {hub === "study" && (
          <aside className="directory-note">
            <LeafMark />
            <p>
              {b(
                "Study Together has joined StudyStream. They appear separately here to help you find a familiar name, but now share a home. External platforms have their own accounts, privacy policies, and pricing.",
                "انضمت Study Together إلى StudyStream. نعرض الاسمين لتسهيل الوصول إلى المنصة التي تعرفها. للمنصات الخارجية حساباتها وسياسات خصوصيتها وأسعارها الخاصة.",
              )}
            </p>
          </aside>
        )}
        {hub !== "study" && (
          <section className="learning-paths">
            <h2>
              {b("A little direction to get you going.", "اتجاه بسيط لبدايتك.")}
            </h2>
            {learningPaths
              .filter((_, i) => (hub === "language" ? i === 1 : i === 0))
              .map((path) => (
                <div className="learning-path" key={path.title}>
                  <div>
                    <h3>{b(path.title, path.ar)}</h3>
                    <p>{b(path.description, path.descriptionAr)}</p>
                  </div>
                  <ol>
                    {path.steps.map((step, i) => (
                      <li key={step}>
                        <ExternalLink
                          href={
                            resources.find((r) => r.id === path.ids[i])!.url
                          }
                        >
                          {step}
                        </ExternalLink>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
          </section>
        )}
        <p className="directory-disclaimer">
          {b(
            "Access labels describe the broad offering, not a guarantee for every course or feature. Check current details on the official site.",
            "تصف تسميات الوصول العرض العام ولا تضمن مجانية كل دورة أو ميزة. راجع التفاصيل الحالية على الموقع الرسمي.",
          )}
        </p>
      </section>
    </>
  );
}
function LeafMark() {
  return <Check size={22} />;
}
