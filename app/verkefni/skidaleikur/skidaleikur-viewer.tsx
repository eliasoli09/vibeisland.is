"use client";

import { Maximize } from "lucide-react";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

const FRAME_ID = "skidaleikur-frame";

// The game cancels Tab while skiing, which would trap keyboard users inside the frame.
// Capturing on the window runs before the game's own listener, so Tab keeps its normal behaviour.
function releaseTab(event: KeyboardEvent) {
  if (event.key === "Tab") event.stopImmediatePropagation();
}

export function SkidaleikurViewer({ src, title }: { src: string; title: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const prepare = useCallback(() => {
    const frame = iframeRef.current;
    if (!frame?.contentWindow) return;

    frame.contentWindow.addEventListener("keydown", releaseTab, true);
    // The arrow keys should work at once, but never take focus from something the visitor has chosen.
    if (document.activeElement === document.body) frame.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const frame = iframeRef.current;

    // React may reactivate a cached route after its effects were cleaned up.
    if (frame && frame.getAttribute("src") !== src) {
      frame.src = src;
    }
    // The game may have finished loading before React attached onLoad.
    prepare();

    return () => {
      if (frame) {
        frame.src = "about:blank";
      }
    };
  }, [src, prepare]);

  return (
    <iframe
      ref={iframeRef}
      id={FRAME_ID}
      src={src}
      title={title}
      onLoad={prepare}
      allow="fullscreen; gamepad; autoplay"
      allowFullScreen
      className="block h-full w-full border-0 bg-[#0b1220]"
    />
  );
}

const noSubscribe = () => () => {};
const canFullscreen = () => document.fullscreenEnabled === true;
const serverCanFullscreen = () => false; // iPhones cannot show a page element in full screen

export function FullscreenButton() {
  const supported = useSyncExternalStore(noSubscribe, canFullscreen, serverCanFullscreen);
  if (!supported) return null;

  const open = async () => {
    const frame = document.getElementById(FRAME_ID);
    if (!frame) return;
    try {
      await frame.requestFullscreen();
    } catch {
      // The browser refused; the game keeps running in the page.
    }
    frame.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={open}
      className="inline-flex shrink-0 cursor-pointer items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/65 transition hover:text-mint"
    >
      <Maximize className="size-4" />
      <span className="sr-only sm:not-sr-only">Fylla skjáinn</span>
    </button>
  );
}
