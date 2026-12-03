import { BellOff, Moon, MapPin, HeartHandshake } from "lucide-react";
import { PageIntro } from "../components/ui";
import BalanceCalculator from "../features/digital-balance/BalanceCalculator";
import DeviceUsageGuide from "../features/digital-balance/DeviceUsageGuide";
import { useI18n } from "../locales/i18n";
export default function DigitalBalance() {
  const { b } = useI18n();
  const tips = [
    {
      icon: BellOff,
      title: b("Let fewer things interrupt.", "قلل ما يقاطعك."),
      text: b(
        "Keep useful alerts. Silence notifications that ask for attention without giving you anything meaningful.",
        "أبقِ التنبيهات المفيدة وأوقف الإشعارات التي تطلب انتباهك دون فائدة واضحة.",
      ),
    },
    {
      icon: MapPin,
      title: b("Give your phone a place.", "خصص مكانًا لهاتفك."),
      text: b(
        "A shelf while you study. A bag during a meal. A small boundary can make presence a little easier.",
        "رف أثناء الدراسة أو حقيبة خلال الوجبة. حدود بسيطة تسهّل الحضور.",
      ),
    },
    {
      icon: Moon,
      title: b("Make a gentler ending.", "اختم يومك بهدوء."),
      text: b(
        "Try replacing a little evening scrolling with a book, a stretch, or planning something good for tomorrow.",
        "استبدل قليلًا من التصفح المسائي بكتاب أو تمدد أو تخطيط لشيء جميل غدًا.",
      ),
    },
    {
      icon: HeartHandshake,
      title: b("Choose what serves you.", "اختر ما يفيدك."),
      text: b(
        "Some screen time connects, teaches, or helps. Pay attention to how you use it, not just how long.",
        "بعض وقت الشاشة يصلنا بالناس ويعلمنا ويساعدنا. انتبه لكيفية استخدامه إلى جانب مدته.",
      ),
    },
  ];
  return (
    <>
      <PageIntro
        title="A little time. A lot of possibility."
        titleAr="قليل من الوقت. كثير من الإمكانات."
        description="Your time is yours. This simple calculator helps you see the bigger picture, without scores or judgments."
        descriptionAr="وقتك ملكك. تساعدك هذه الحاسبة على رؤية الصورة الكاملة دون درجات أو أحكام."
      />
      <section className="section container">
        <BalanceCalculator />
        <DeviceUsageGuide />
        <div className="balance-tips">
          <h2>
            {b(
              "Start small. Stay kind to yourself.",
              "ابدأ بخطوة صغيرة وكن لطيفًا بنفسك.",
            )}
          </h2>
          <div>
            {tips.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={26} strokeWidth={1.4} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
