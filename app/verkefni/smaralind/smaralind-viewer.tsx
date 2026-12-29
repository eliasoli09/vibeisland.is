"use client";

import { Maximize } from "lucide-react";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

const FRAME_ID = "smaralind-frame";

export function SmaralindViewer({ src, title }: { src: string; title: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const prepare = useCallback(() => {
    const frame = iframeRef.current;
    if (!frame?.contentWindow) return;

    // Keyboard input goes to the game only while the frame has focus.
    // Never take focus from something the visitor has chosen, such as the full screen button.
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
      // pointer-lock lets the mouse look around; gamepad lets a controller, such as a PS5 one, play;
      // microphone is for the open microphone in online play, which stays off until the player opens it.
      allow="fullscreen; gamepad; autoplay; pointer-lock; microphone"
      allowFullScreen
      className="block h-full w-full border-0 bg-[#150a12]"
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
