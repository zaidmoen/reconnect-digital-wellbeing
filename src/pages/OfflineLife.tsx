import { useState } from "react";
import {
  Users,
  Footprints,
  BookOpen,
  Leaf,
  HandHeart,
  Palette,
  GraduationCap,
  Shuffle,
} from "lucide-react";
import { useI18n } from "../locales/i18n";
import { Picture } from "../components/ui";
const activities = [
  {
    en: "Connection",
    ar: "العلاقات",
    icon: Users,
    image: "study",
    title: "Be there. Really there.",
    titleAr: "كن حاضرًا بكل انتباهك.",
    ideas: [
      "Invite someone for a walk without checking your phones.",
      "Ask a friend what has been on their mind lately.",
      "Cook a simple meal with family or roommates.",
    ],
    ideasAr: [
      "ادعُ شخصًا للمشي دون تفقد الهواتف.",
      "اسأل صديقًا عما يشغل باله مؤخرًا.",
      "اطبخ وجبة بسيطة مع عائلتك أو زملائك.",
    ],
  },
  {
    en: "Movement",
    ar: "الحركة",
    icon: Footprints,
    image: "forest",
    title: "Let your body lead.",
    titleAr: "دع جسدك يقودك.",
    ideas: [
      "Take a ten-minute walk between study sessions.",
      "Stretch gently while the kettle boils.",
      "Try a sport with a friend, just for the fun of it.",
    ],
    ideasAr: [
      "امشِ عشر دقائق بين جلسات الدراسة.",
      "تمدد بلطف أثناء غلي الماء.",
      "جرب رياضة مع صديق لمجرد الاستمتاع.",
    ],
  },
  {
    en: "Reading",
    ar: "القراءة",
    icon: BookOpen,
    image: "library",
    title: "Get lost in a good page.",
    titleAr: "سافر بين صفحات كتاب.",
    ideas: [
      "Read one chapter of a book you already own.",
      "Visit your local library and browse without a plan.",
      "Swap a favorite book with someone you know.",
    ],
    ideasAr: [
      "اقرأ فصلًا من كتاب تملكه بالفعل.",
      "زر مكتبتك المحلية وتصفح دون خطة.",
      "تبادل كتابًا مفضلًا مع شخص تعرفه.",
    ],
  },
  {
    en: "Nature",
    ar: "الطبيعة",
    icon: Leaf,
    image: "forest",
    title: "A different kind of feed.",
    titleAr: "تأمل ما حولك.",
    ideas: [
      "Sit somewhere green and notice the sounds for five minutes.",
      "Watch the sunset without photographing it.",
      "Care for a plant or grow a few herbs by your window.",
    ],
    ideasAr: [
      "اجلس في مكان أخضر ولاحظ الأصوات خمس دقائق.",
      "شاهد الغروب دون تصويره.",
      "اعتنِ بنبتة أو ازرع أعشابًا قرب نافذتك.",
    ],
  },
  {
    en: "Giving back",
    ar: "التطوع",
    icon: HandHeart,
    image: "study",
    title: "Make someone’s day a little better.",
    titleAr: "أضف شيئًا جميلًا ليوم شخص آخر.",
    ideas: [
      "Ask a local community group what help they need.",
      "Help a classmate understand a difficult topic.",
      "Pick up litter on your regular walking route.",
    ],
    ideasAr: [
      "اسأل مجموعة مجتمعية محلية عن المساعدة التي تحتاجها.",
      "ساعد زميلًا على فهم موضوع صعب.",
      "اجمع النفايات في طريق مشيك المعتاد.",
    ],
  },
  {
    en: "Creativity",
    ar: "الإبداع",
    icon: Palette,
    image: "language",
    title: "Make something with your hands.",
    titleAr: "اصنع شيئًا بيديك.",
    ideas: [
      "Sketch what you can see from your window.",
      "Write a handwritten letter you might actually send.",
      "Cook a new recipe with what is already in your kitchen.",
    ],
    ideasAr: [
      "ارسم ما تراه من نافذتك.",
      "اكتب رسالة بخط يدك لشخص تحبه.",
      "اطبخ وصفة جديدة مما يوجد في مطبخك.",
    ],
  },
  {
    en: "Campus life",
    ar: "الحياة الجامعية",
    icon: GraduationCap,
    image: "study",
    title: "Your campus has more to offer.",
    titleAr: "في جامعتك ما يستحق الاكتشاف.",
    ideas: [
      "Check the campus noticeboard for a club or event.",
      "Study somewhere new and say hello to someone.",
      "Attend a student talk outside your usual subject.",
    ],
    ideasAr: [
      "تفقد لوحة الإعلانات لنادٍ أو فعالية.",
      "ادرس في مكان جديد وألقِ التحية على شخص.",
      "احضر لقاءً طلابيًا خارج تخصصك.",
    ],
  },
];
export default function OfflineLife() {
  const { b, ar } = useI18n();
  const [active, setActive] = useState(0);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const a = activities[active];
  return (
    <>
      <section className="offline-page-hero">
        <Picture name="forest" alt="" />
        <div className="container">
          <Leaf size={34} />
          <h1>
            {b(
              "Life is happening.\nCome back to it.",
              "الحياة تحدث الآن.\nعد إليها.",
            )}
          </h1>
          <p>
            {b(
              "You don’t need a bigger plan. Sometimes, you just need to put the phone down and step into the day.",
              "لا تحتاج لخطة كبيرة. أحيانًا، كل ما تحتاجه هو ترك هاتفك والانطلاق ليومك.",
            )}
          </p>
        </div>
      </section>
      <section className="section container offline-activities">
        <h2>{b("What would feel good today?", "ما الذي سيجعل يومك أجمل؟")}</h2>
        <div
          className="activity-tabs"
          role="tablist"
          aria-label={b("Offline activities", "أنشطة خارج الشاشة")}
        >
          {activities.map((c, i) => (
            <button
              key={c.en}
              role="tab"
              id={`activity-tab-${i}`}
              aria-controls="activity-panel"
              aria-selected={active === i}
              tabIndex={active === i ? 0 : -1}
              className={active === i ? "active" : ""}
              onClick={() => {
                setActive(i);
                setSuggestion(null);
              }}
              onKeyDown={(e) => {
                if (
                  ["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)
                ) {
                  e.preventDefault();
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? activities.length - 1
                        : (i +
                            (e.key === "ArrowRight"
                              ? ar
                                ? -1
                                : 1
                              : ar
                                ? 1
                                : -1) +
                            activities.length) %
                          activities.length;
                  setActive(next);
                  document.getElementById(`activity-tab-${next}`)?.focus();
                }
              }}
            >
              <c.icon size={18} />
              {b(c.en, c.ar)}
            </button>
          ))}
        </div>
        <div
          className="activity-panel"
          id="activity-panel"
          role="tabpanel"
          aria-labelledby={`activity-tab-${active}`}
        >
          <Picture name={a.image} alt="" />
          <div>
            <h3>{b(a.title, a.titleAr)}</h3>
            <ul>
              {(ar ? a.ideasAr : a.ideas).map((idea) => (
                <li key={idea}>{idea}</li>
              ))}
            </ul>
            <p className="quiet-note">
              {b(
                "Choose one. Keep it simple. Leave the screen when you’re ready.",
                "اختر نشاطًا واحدًا وبسيطًا. اترك الشاشة عندما تكون جاهزًا.",
              )}
            </p>
          </div>
        </div>
        <div className="offline-surprise">
          <button
            className="button"
            onClick={() => {
              const all = activities.flatMap((c) => (ar ? c.ideasAr : c.ideas));
              const alternatives = all.filter((x) => x !== suggestion);
              setSuggestion(
                alternatives[Math.floor(Math.random() * alternatives.length)],
              );
            }}
          >
            <Shuffle size={18} />
            {b("Pick a small adventure for me", "اختر لي مغامرة صغيرة")}
          </button>
          <p aria-live="polite">{suggestion}</p>
        </div>
      </section>
    </>
  );
}
