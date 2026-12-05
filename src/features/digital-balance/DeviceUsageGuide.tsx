import { ExternalLink } from "../../components/ui";
import { useI18n } from "../../locales/i18n";

export default function DeviceUsageGuide() {
  const { b } = useI18n();
  const devices = [
    {
      platform: b("iPhone", "آيفون"),
      path: b("Settings → Screen Time", "الإعدادات ← مدة استخدام الجهاز"),
      instruction: b(
        "Open App & Website Activity to see where your time went. For an estimate, look at a typical week rather than a single unusual day.",
        "افتح «نشاط التطبيقات والمواقع» لترى كيف قضيت وقتك. اختر أسبوعًا اعتياديًا بدل الاعتماد على يوم واحد مختلف.",
      ),
      label: b("Apple’s Screen Time guide", "دليل مدة استخدام الجهاز من Apple"),
      url: "https://support.apple.com/guide/iphone/set-up-screen-time-for-yourself-iphbfa595995/ios",
    },
    {
      platform: b("Android", "أندرويد"),
      path: b(
        "Settings → Digital Wellbeing & parental controls",
        "الإعدادات ← الرفاهية الرقمية وأدوات الرقابة الأبوية",
      ),
      instruction: b(
        "Tap the chart to see your app usage. Names and availability may vary by phone.",
        "اضغط على الرسم لعرض استخدام التطبيقات. قد تختلف أسماء الإعدادات وتوفّرها حسب الهاتف.",
      ),
      label: b(
        "Google’s Digital Wellbeing guide",
        "دليل الرفاهية الرقمية من Google",
      ),
      url: "https://support.google.com/android/answer/9346420",
    },
  ];
  return (
    <section className="device-guide" aria-labelledby="device-guide-title">
      <h2 id="device-guide-title">
        {b("Find your screen time", "اعرف مدة استخدام هاتفك")}
      </h2>
      <p>
        {b(
          "Not sure what to enter above? Check your phone’s usage report and enter an estimate yourself. Reconnect can’t read your device activity.",
          "لست متأكدًا مما تدخله في الحاسبة؟ راجع تقرير الاستخدام على هاتفك وأدخل تقديرك بنفسك. لا يستطيع Reconnect قراءة نشاط جهازك.",
        )}
      </p>
      <ul role="list">
        {devices.map(({ platform, path, instruction, label, url }) => (
          <li key={url}>
            <h3>{platform}</h3>
            <p className="device-path">{path}</p>
            <p>{instruction}</p>
            <ExternalLink href={url} className="text-link">
              {label}
            </ExternalLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
