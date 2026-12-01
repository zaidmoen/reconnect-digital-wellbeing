import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import {
  Users,
  Languages,
  GraduationCap,
  Target,
  ArrowUpRight,
  Leaf,
  Clock3,
  Heart,
  Bell,
  MessageCircle,
  Infinity as InfinityIcon,
  Play,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ButtonLink, Picture } from "../components/ui";
import { useI18n } from "../locales/i18n";
import Timer from "../features/focus-room/Timer";
import BalanceCalculator from "../features/digital-balance/BalanceCalculator";
import { useAppStore } from "../stores/useAppStore";
gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { t, b } = useI18n();
  const root = useRef<HTMLDivElement>(null);
  const completedDays = useAppStore((s) => s.challenge);
  const days = completedDays.length;
  useLayoutEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", {
        y: 20,
        opacity: 0.65,
        duration: 1,
        stagger: 0.12,
        ease: "expo.out",
      });
      gsap.to(".hero-picture", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.fromTo(
        ".manifesto-word",
        { color: "#aab99c" },
        {
          color: "#eef2d7",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".manifesto",
            start: "top 80%",
            end: "bottom 50%",
            scrub: 1,
          },
        },
      );
    }, root);
    return () => ctx.revert();
  }, []);
  const hubs = [
    {
      title: t("study"),
      to: "/study-together",
      image: "study",
      icon: Users,
      text: b(
        "Good company. Shared goals. A little more motivation.",
        "رفقة طيبة وأهداف مشتركة ودافع أكبر للدراسة.",
      ),
    },
    {
      title: t("language"),
      to: "/language-hub",
      image: "language",
      icon: Languages,
      text: b(
        "A new language opens up a whole new world.",
        "لغة جديدة تفتح أمامك عالمًا جديدًا.",
      ),
    },
    {
      title: t("learning"),
      to: "/learning-hub",
      image: "learning",
      icon: GraduationCap,
      text: b(
        "Follow your curiosity. Find something worth learning.",
        "اتبع فضولك واعثر على ما يستحق التعلم.",
      ),
    },
    {
      title: t("focus"),
      to: "/focus-room",
      image: "library",
      icon: Target,
      text: b(
        "One clear intention. A quiet space to make it happen.",
        "نية واضحة ومساحة هادئة لتحقيقها.",
      ),
    },
  ];
  return (
    <div ref={root}>
      <section className="hero">
        <picture>
          <source media="(max-width: 600px)" srcSet="/images/hero-small.webp" />
          <img
            className="hero-picture"
            src="/images/hero.webp"
            alt={b(
              "A student enjoying the sunlight while friends connect in a peaceful university garden",
              "طالبة تستمتع بضوء الشمس وأصدقاء يتواصلون في حديقة جامعية هادئة",
            )}
            fetchPriority="high"
          />
        </picture>
        <div className="hero-shade" />
        <div className="container hero-content">
          <div className="hero-copy">
            <h1>
              {b("Less Scrolling.", "تصفح أقل.")}
              <br />
              <em>{b("More Living.", "حياة أكثر.")}</em>
            </h1>
            <p className="hero-description">
              {b(
                "Make space for what matters. A digital wellbeing platform to help you focus, learn, and reconnect with real life.",
                "افسح المجال لما يهمك. منصة للرفاه الرقمي تساعدك على التركيز والتعلم والعودة إلى الحياة الحقيقية.",
              )}
            </p>
            <div className="hero-actions">
              <ButtonLink to="/learning-hub">
                <Leaf size={18} />
                {t("explore")}
                <ArrowUpRight size={19} />
              </ButtonLink>
              <ButtonLink to="/focus-room" secondary>
                <Target size={18} />
                {t("enter")}
              </ButtonLink>
            </div>
            <p className="hero-mission">{t("mission")}</p>
            <div className="hero-values">
              <span>
                <ShieldCheck size={17} />
                {b("Private by nature", "خصوصيتك أولًا")}
              </span>
              <span>
                <Clock3 size={17} />
                {b("Your time, reclaimed", "استعد وقتك")}
              </span>
              <span>
                <Heart size={17} />
                {b("Made for real life", "صُممت للحياة")}
              </span>
            </div>
          </div>
          <div className="digital-echo" aria-hidden="true">
            <div className="echo-phone">
              <Bell />
              <MessageCircle />
              <Play />
              <InfinityIcon />
            </div>
          </div>
        </div>
        <span className="hero-caption">
          {b(
            "A little less online. A little more here.",
            "حضور أكبر. اتصال أقل.",
          )}
        </span>
      </section>
      <section
        className="resource-overview container"
        aria-label={b("Explore meaningful resources", "اكتشف مصادر مفيدة")}
      >
        {hubs.map(({ title, to, image, icon: Icon, text }) => (
          <Link to={to} className="hub-card" key={to}>
            <div className="hub-card-image">
              <Picture name={image} alt="" />
              <span className="hub-icon">
                <Icon size={26} strokeWidth={1.5} />
              </span>
            </div>
            <div className="hub-card-copy">
              <h2>{title}</h2>
              <p>{text}</p>
              <span className="round-link">
                <ArrowUpRight size={20} />
              </span>
            </div>
          </Link>
        ))}
      </section>
      <section className="manifesto">
        <div className="container manifesto-inner">
          <Leaf size={30} />
          <h2>
            {b(
              "Your attention is precious.\nSpend it on a life you love.",
              "انتباهك ثمين.\nامنحه لحياة تحبها.",
            )
              .split(" ")
              .map((word, i) => (
                <span key={i} className="manifesto-word">
                  {word}{" "}
                </span>
              ))}
          </h2>
          <p>
            {b(
              "Technology can be a bridge to something meaningful. We’re here to help you cross it, then look up.",
              "يمكن للتكنولوجيا أن تكون جسرًا إلى ما يستحق. نحن هنا لمساعدتك على عبوره ثم رفع نظرك للحياة.",
            )}
          </p>
        </div>
      </section>
      <section className="section container study-preview">
        <div className="study-photo">
          <Picture
            name="study"
            alt={b(
              "Students sharing ideas around a table",
              "طلاب يتبادلون الأفكار حول طاولة",
            )}
          />
          <span className="photo-note">
            <Users size={18} />
            {b(
              "Find your people. Find your rhythm.",
              "اعثر على رفقتك وإيقاعك.",
            )}
          </span>
        </div>
        <div className="editorial-copy">
          <h2>
            {b(
              "A little company.\nA lot more possibility.",
              "رفقة صغيرة.\nإمكانات أكبر.",
            )}
          </h2>
          <p>
            {b(
              "Some days, starting is the hardest part. A shared study room or an accountability partner can make showing up feel a little easier.",
              "في بعض الأيام، تكون البداية هي الأصعب. قد تجعل غرفة دراسة مشتركة أو شريك للدراسة الالتزام أسهل.",
            )}
          </p>
          <p>
            {b(
              "Discover real communities. Bring your own goals. Work alongside people on their own journey.",
              "اكتشف مجتمعات حقيقية. أحضر أهدافك وادرس بجانب أشخاص يسيرون في رحلتهم الخاصة.",
            )}
          </p>
          <ButtonLink to="/study-together">
            {b("Find your study space", "اعثر على مساحة للدراسة")}
            <Users size={18} />
          </ButtonLink>
        </div>
      </section>
      <section className="focus-preview">
        <div className="container focus-preview-grid">
          <div className="editorial-copy">
            <Headphones size={28} strokeWidth={1.3} />
            <h2>
              {b(
                "Settle in.\nLet the world wait.",
                "استقر هنا.\nدع العالم ينتظر.",
              )}
            </h2>
            <p>
              {b(
                "A gentle timer, a clear intention, and the sounds of somewhere peaceful. Everything you need to begin.",
                "مؤقت هادئ ومهمة واضحة وأصوات مكان مريح. كل ما تحتاجه لتبدأ.",
              )}
            </p>
            <ButtonLink to="/focus-room" secondary>
              {t("enter")}
              <Target size={18} />
            </ButtonLink>
            <span className="quiet-note">
              {b(
                "This timer is real. Your session continues in the Focus Room.",
                "هذا مؤقت فعلي. تستمر جلستك في غرفة التركيز.",
              )}
            </span>
          </div>
          <div className="preview-timer">
            <Timer compact />
          </div>
        </div>
      </section>
      <section className="section container balance-preview">
        <div className="section-heading">
          <h2>
            {b("What could your time become?", "ماذا يمكن أن تصنع بوقتك؟")}
          </h2>
          <p>
            {b(
              "Small changes add up. Take a gentle look at the time in your hands.",
              "التغييرات الصغيرة تتراكم. ألقِ نظرة هادئة على الوقت بين يديك.",
            )}
          </p>
        </div>
        <BalanceCalculator compact />
        <Link className="text-link" to="/digital-balance">
          {b("Explore your digital balance", "اكتشف توازنك الرقمي")}
          <ArrowUpRight size={18} />
        </Link>
      </section>
      <section className="offline-preview">
        <Picture name="forest" alt="" />
        <div className="container offline-preview-copy">
          <Leaf size={32} />
          <h2>
            {b(
              "There’s a whole world\nbeyond the screen.",
              "هناك عالم كامل\nخارج الشاشة.",
            )}
          </h2>
          <p>
            {b(
              "The walk with no destination. The conversation that runs long. The book you’ve been meaning to open. Make a little room.",
              "مشي بلا وجهة. حديث يطول مع صديق. كتاب تنتظر قراءته. افسح قليلًا من الوقت.",
            )}
          </p>
          <ButtonLink to="/offline-life">
            {b(
              "Find your next offline moment",
              "اكتشف لحظتك القادمة خارج الشاشة",
            )}
            <Leaf size={18} />
          </ButtonLink>
        </div>
      </section>
      <section className="section container challenge-preview">
        <div className="editorial-copy">
          <h2>
            {b(
              "Seven small steps.\nA little more you.",
              "سبع خطوات صغيرة.\nمساحة أكبر لنفسك.",
            )}
          </h2>
          <p>
            {b(
              "No perfect streaks. No catching up. Just seven thoughtful invitations to build a healthier relationship with your screen.",
              "دون ضغط أو سلاسل إنجاز مثالية. سبع دعوات بسيطة لبناء علاقة أكثر توازنًا مع شاشتك.",
            )}
          </p>
          <ButtonLink to="/challenge">
            {days
              ? b("Continue your journey", "أكمل رحلتك")
              : b("Begin the 7-day challenge", "ابدأ تحدي الأيام السبعة")}
            <Leaf size={18} />
          </ButtonLink>
        </div>
        <div
          className="week-preview"
          aria-label={`${days}/7 ${b("days completed", "أيام مكتملة")}`}
        >
          <div className="week-leaf">
            <Leaf size={56} strokeWidth={1} />
          </div>
          <div className="week-days">
            {Array.from({ length: 7 }, (_, i) => (
              <Link
                to="/challenge"
                key={i}
                className={completedDays.includes(i + 1) ? "complete" : ""}
                aria-label={`${t("day")} ${i + 1}`}
              >
                {i + 1}
              </Link>
            ))}
          </div>
          <p>
            {b(
              "Go at your pace. Every small step counts.",
              "سر على مهل. كل خطوة صغيرة لها قيمتها.",
            )}
          </p>
        </div>
      </section>
      <section className="mission-close container">
        <span className="mission-line" />
        <Leaf size={26} />
        <h2>
          {b(
            "Use technology with intention.\nLive your life with attention.",
            "استخدم التكنولوجيا بوعي.\nوعش حياتك بانتباه.",
          )}
        </h2>
        <Link className="text-link" to="/about">
          {b("The story behind RECONNECT", "حكاية RECONNECT")}
          <ArrowUpRight size={18} />
        </Link>
      </section>
    </div>
  );
}
