import type { ReactNode, CSSProperties } from "react";
import { Link } from "react-router";
import { Leaf, ArrowUpRight } from "lucide-react";
import { useI18n } from "../locales/i18n";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="RECONNECT home">
      <Leaf size={33} strokeWidth={1.4} />
      <span>RECONNECT</span>
    </Link>
  );
}
export function ButtonLink({
  to,
  children,
  secondary = false,
  className = "",
}: {
  to: string;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={`button magnetic ${secondary ? "button-outline" : ""} ${className}`}
      onPointerMove={(e) => {
        if (
          matchMedia(
            "(pointer:fine) and (prefers-reduced-motion: no-preference)",
          ).matches
        ) {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.07}px,${(e.clientY - r.top - r.height / 2) * 0.12}px)`;
        }
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.transform = "";
      }}
    >
      {children}
    </Link>
  );
}
export function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const { b } = useI18n();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
      <span className="sr-only">
        {b(" (opens in new tab)", " (يفتح في علامة تبويب جديدة)")}
      </span>
    </a>
  );
}
export function PageIntro({
  title,
  titleAr,
  description,
  descriptionAr,
  image,
}: {
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  image?: string;
}) {
  const { b } = useI18n();
  return (
    <header className={`page-intro ${image ? "has-image" : ""}`}>
      <div className="container intro-inner">
        <div>
          <h1>{b(title, titleAr)}</h1>
          <p>{b(description, descriptionAr)}</p>
        </div>
        {image && (
          <img
            src={`/images/${image}.webp`}
            alt=""
            className="intro-image"
            fetchPriority="high"
          />
        )}
      </div>
    </header>
  );
}
export function Empty({ children }: { children: ReactNode }) {
  return (
    <div className="empty">
      <Leaf size={34} />
      <p>{children}</p>
    </div>
  );
}
export function Picture({
  name,
  alt,
  className = "",
  style,
}: {
  name: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <img
      src={`/images/${name}.webp`}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      style={style}
    />
  );
}
