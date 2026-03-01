"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { HeroUIProvider } from "@heroui/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

function killSmootherAndRestoreScroll(
  smootherRef: React.MutableRefObject<ReturnType<typeof ScrollSmoother.get> | null>
) {
  if (smootherRef.current) {
    try {
      smootherRef.current.kill();
    } catch {
      /* noop */
    }
    smootherRef.current = null;
  }
  // Restore normal scroll on body/html in case GSAP left overflow/transform
  if (typeof document !== "undefined") {
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }
  ScrollTrigger.refresh();
}

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const smootherRef = useRef<ReturnType<typeof ScrollSmoother.get>>(null);

  // Kill ScrollSmoother when leaving home so other pages can scroll normally
  useEffect(() => {
    if (pathname !== "/") {
      killSmootherAndRestoreScroll(smootherRef);
    }
  }, [pathname]);

  useEffect(() => {
    let mounted = true;
    let timeoutId: ReturnType<typeof setTimeout>;

    const init = () => {
      if (!mounted || pathname !== "/") return;
      const wrapper = document.getElementById("smooth-wrapper");
      const content = document.getElementById("smooth-content");
      if (!wrapper || !content) return;
      if (smootherRef.current) return;
      try {
        smootherRef.current = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 0.8,
          effects: true,
          smoothTouch: 0.1,
        });
        requestAnimationFrame(() => ScrollTrigger.refresh());
        setTimeout(() => ScrollTrigger.refresh(), 150);
        // Refresh again after images/content may have loaded
        setTimeout(() => ScrollTrigger.refresh(), 800);
      } catch {
        smootherRef.current = null;
      }
    };

    timeoutId = setTimeout(init, 50);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    // Refresh when tab becomes visible again (e.g. user returns to tab)
    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") ScrollTrigger.refresh();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Refresh after window load (images etc. may have changed height)
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("load", onLoad);
      killSmootherAndRestoreScroll(smootherRef);
    };
  }, [pathname]);

  return <HeroUIProvider>{children}</HeroUIProvider>;
}
