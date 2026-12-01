import { Leaf } from "lucide-react";
import { ButtonLink } from "../components/ui";
import { useI18n } from "../locales/i18n";
export default function NotFound() {
  const { b, t } = useI18n();
  return (
    <section className="not-found container">
      <Leaf size={42} />
      <h1>{b("A little off the path.", "خطوة خارج المسار.")}</h1>
      <p>
        {b(
          "This page isn’t here. Let’s find somewhere meaningful to go.",
          "هذه الصفحة غير موجودة. لنعد إلى مسار مفيد.",
        )}
      </p>
      <ButtonLink to="/">{t("home")}</ButtonLink>
    </section>
  );
}
