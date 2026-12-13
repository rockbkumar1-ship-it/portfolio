import { useEffect } from "react";
import { profile } from "@/components/portfolio/data";

const SESSION_KEY = "ayush_resume_downloaded";

/**
 * Auto-downloads the resume PDF once per browser session when the
 * portfolio is first opened. Uses sessionStorage so it doesn't re-trigger
 * on every refresh (annoying) but does re-trigger when the user comes
 * back in a new session.
 *
 * Adds a small delay so it doesn't compete with the page's initial paint.
 */
export function useAutoDownloadResume(delayMs = 1500) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Respect users who've already downloaded this session
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;

    // Respect users who prefer reduced motion / data saver heuristics:
    // skip auto-download on slow connections
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return;

    const timer = setTimeout(() => {
      try {
        const a = document.createElement("a");
        a.href = profile.resumeUrl;
        a.download = profile.resumeFilename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Silent fail — non-critical enhancement
      }
    }, delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);
}
