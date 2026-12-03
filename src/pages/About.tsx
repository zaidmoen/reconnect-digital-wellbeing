import { Leaf, ShieldCheck, Heart, Compass } from "lucide-react";
import { ButtonLink, Picture } from "../components/ui";
import { useI18n } from "../locales/i18n";
import { team } from "../data/team";
import LocalProgressExport from "../features/privacy/LocalProgressExport";
export default function About() {
  const { b, t } = useI18n();
  return (
    <>
      <section className="about-hero container">
        <Leaf size={36} strokeWidth={1.1} />
        <h1>
          {b(
            "A better relationship\nwith the digital world.",
            "علاقة أفضل\nمع العالم الرقمي.",
          )}
        </h1>
        <p>
          {b(
            "RECONNECT began with a simple question: what would our days feel like if we gave a little more attention to the life happening around us?",
            "بدأت RECONNECT بسؤال بسيط: كيف ستبدو أيامنا لو منحنا الحياة من حولنا قدرًا أكبر من الانتباه؟",
          )}
        </p>
        <p className="arabic-slogan" lang="ar" dir="rtl">
          لا تجعل العالم الافتراضي يسرق عالمك الحقيقي.
        </p>
      </section>
      <div className="about-panorama">
        <Picture
          name="hero"
          alt={b(
            "Friends and students enjoying life outdoors",
            "طلاب وأصدقاء يستمتعون بالحياة في الخارج",
          )}
        />
      </div>
      <section className="section container about-story">
        <h2>
          {b("More intention.\nMore connection.", "وعي أكبر.\nتواصل أعمق.")}
        </h2>
        <div>
          <p>
            {b(
              "A phone can hold a classroom, a conversation, and a world of possibility. It can also keep asking for our attention long after we meant to put it down.",
              "يمكن للهاتف أن يحمل فصلًا دراسيًا ومحادثة وعالمًا من الإمكانات. وقد يستمر أيضًا في طلب انتباهنا بعد أن أردنا تركه.",
            )}
          </p>
          <p>
            {b(
              "For students, that tension can show up during study, time with friends, and the quiet moments in between. RECONNECT offers practical ways to choose what happens next: a focus session, a meaningful resource, or a little time offline.",
              "للطلاب، يظهر هذا التوازن خلال الدراسة ووقت الأصدقاء واللحظات الهادئة بينهما. تقدم RECONNECT طرقًا عملية لاختيار خطوتك التالية: جلسة تركيز أو مصدر مفيد أو وقت خارج الشاشة.",
            )}
          </p>
          <p>
            {b(
              "Our purpose is intentional use of technology. Keep what helps you grow. Make room for what makes your life feel full.",
              "هدفنا استخدام التكنولوجيا بوعي. احتفظ بما يساعدك على النمو وافسح المجال لما يمنح حياتك معناها.",
            )}
          </p>
        </div>
      </section>
      <section className="about-principles">
        <div className="container">
          <h2>{b("A few things we care about.", "أشياء نهتم بها.")}</h2>
          <div>
            {[
              {
                icon: ShieldCheck,
                title: b("Your privacy, naturally.", "خصوصيتك أولًا."),
                text: b(
                  "No accounts, analytics, or personal data collection. Your progress stays in this browser on this device. Clearing browser data clears that progress.",
                  "دون حسابات أو تحليلات أو جمع للبيانات. يبقى تقدمك في هذا المتصفح على هذا الجهاز، ويُمسح عند مسح بيانات المتصفح.",
                ),
              },
              {
                icon: Compass,
                title: b("Useful, with purpose.", "فائدة بهدف واضح."),
                text: b(
                  "Real resources, practical tools, and honest locally recorded activity. We don’t measure success by how long you stay here.",
                  "مصادر حقيقية وأدوات عملية ونشاط فعلي محفوظ محليًا. لا نقيس النجاح بمدة بقائك هنا.",
                ),
              },
              {
                icon: Heart,
                title: b("Small steps, no pressure.", "خطوات صغيرة دون ضغط."),
                text: b(
                  "No scores about who you are. No perfect streak to maintain. Just thoughtful choices, at your own pace.",
                  "دون درجات تحكم عليك أو سلسلة إنجاز مثالية. خيارات مدروسة وفق إيقاعك الخاص.",
                ),
              },
            ].map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon size={28} strokeWidth={1.3} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <LocalProgressExport />
      <section className="section container team-section">
        <h2>{b("People, at the heart of it.", "الإنسان في قلب المبادرة.")}</h2>
        {team.length ? (
          <div className="team-grid">
            {team.map((person) => (
              <article key={person.name}>
                <h3>{b(person.name, person.nameAr)}</h3>
                <p>{b(person.responsibility, person.responsibilityAr)}</p>
              </article>
            ))}
          </div>
        ) : (
          <p>
            {b(
              "A student initiative built around a shared belief: our tools should help us live better. Contributor names will be shared when the team provides them.",
              "مبادرة طلابية تنطلق من إيمان مشترك: يجب أن تساعدنا أدواتنا على عيش حياة أفضل. ستُشارك أسماء المساهمين عندما يقدمها الفريق.",
            )}
          </p>
        )}
        <ButtonLink to="/focus-room">{t("enter")}</ButtonLink>
      </section>
    </>
  );
}
