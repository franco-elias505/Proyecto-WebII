import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function TasteMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    let active = true;
    let motion;
    let moments;
    let pending = 0;
    let interacting = false;
    const scope = document.querySelector("main");
    async function refresh() {
      const motionUrl = new URL(
        "/taste/motion/motion.js",
        window.location.origin,
      ).href;
      const momentsUrl = new URL(
        "/taste/moments/moments.js",
        window.location.origin,
      ).href;
      const [motionModule, momentModule] = await Promise.all([
        import(/* @vite-ignore */ motionUrl),
        import(/* @vite-ignore */ momentsUrl),
      ]);
      if (!active) return;
      motion = motionModule;
      moments = momentModule;
      motion.refresh();
      if (scope && !interacting) {
        await moments.mountAll(scope);
        if (interacting) moments.unmountAll(scope);
      }
    }
    void refresh().catch(() =>
      document.documentElement.classList.remove("m-enter"),
    );
    const observer = new MutationObserver((records) => {
      if (
        !records.some((record) =>
          [...record.addedNodes].some(
            (node) =>
              node.nodeType === 1 &&
              (node.matches(".hero,[data-moment]") ||
                node.querySelector(".hero,[data-moment]")),
          ),
        )
      )
        return;
      cancelAnimationFrame(pending);
      pending = requestAnimationFrame(() => {
        void refresh().catch(() =>
          document.documentElement.classList.remove("m-enter"),
        );
      });
    });
    function showFocusedContent(event) {
      if (!event.target.closest("[data-moment]")) return;
      interacting = true;
      if (moments && scope) moments.unmountAll(scope);
    }
    if (scope) {
      observer.observe(scope, { childList: true, subtree: true });
      scope.addEventListener("focusin", showFocusedContent);
    }
    return () => {
      active = false;
      cancelAnimationFrame(pending);
      observer.disconnect();
      scope?.removeEventListener("focusin", showFocusedContent);
      if (scope && moments) moments.unmountAll(scope);
    };
  }, [pathname]);
  return null;
}
