import { Component, lazy, Suspense, useEffect } from "react";
import type { ReactNode } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { MotionConfig } from "motion/react";
import Shell from "./components/layout/Shell";
import Home from "./pages/Home";
import { TimerBridge } from "./features/focus-room/Timer";
import { useAppStore } from "./stores/useAppStore";
import i18n from "./locales/i18n";
const ResourceDirectory = lazy(() => import("./pages/ResourceDirectory"));
const FocusRoom = lazy(() => import("./pages/FocusRoom"));
const DigitalBalance = lazy(() => import("./pages/DigitalBalance"));
const Challenge = lazy(() => import("./pages/Challenge"));
const OfflineLife = lazy(() => import("./pages/OfflineLife"));
const About = lazy(() => import("./pages/About"));
const NotFound = lazy(() => import("./pages/NotFound"));
function PageMeta() {
  const { pathname } = useLocation();
  const language = useAppStore((s) => s.language);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    void i18n.changeLanguage(language);
  }, [language]);
  useEffect(() => {
    const names: Record<string, string> = {
      "/": "Less Scrolling. More Living.",
      "/study-together": "Study Together",
      "/language-hub": "Language Hub",
      "/learning-hub": "Learning Hub",
      "/focus-room": "Focus Room",
      "/digital-balance": "Digital Balance",
      "/challenge": "7-Day Challenge",
      "/offline-life": "Offline Life",
      "/about": "Our story",
    };
    if (!useAppStore.getState().timer.running)
      document.title = `${names[pathname] || "Find your way"} · RECONNECT`;
  }, [pathname]);
  return null;
}
class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <main className="not-found container">
        <h1>Let’s take a breath.</h1>
        <p>
          Something didn’t load. Your saved progress is still on this device.
        </p>
        <button className="button" onClick={() => location.reload()}>
          Reload RECONNECT
        </button>
      </main>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <MotionConfig reducedMotion="user">
          <PageMeta />
          <TimerBridge />
          <Suspense
            fallback={
              <div className="page-loading" role="status">
                <span>RECONNECT</span>
                <p>Preparing a little space for you…</p>
              </div>
            }
          >
            <Routes>
              <Route element={<Shell />}>
                <Route index element={<Home />} />
                <Route
                  path="study-together"
                  element={<ResourceDirectory key="study" hub="study" />}
                />
                <Route
                  path="language-hub"
                  element={<ResourceDirectory key="language" hub="language" />}
                />
                <Route
                  path="learning-hub"
                  element={<ResourceDirectory key="learning" hub="learning" />}
                />
                <Route path="focus-room" element={<FocusRoom />} />
                <Route path="digital-balance" element={<DigitalBalance />} />
                <Route path="challenge" element={<Challenge />} />
                <Route path="offline-life" element={<OfflineLife />} />
                <Route path="about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
        </MotionConfig>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
