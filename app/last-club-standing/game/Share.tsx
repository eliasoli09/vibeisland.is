"use client";

import { useState } from "react";
import s from "./lcs.module.css";

/**
 * Native share sheet on phones, plain links everywhere else.
 * `post` is a complete post for X, link included. The share sheet uses it too, since X is one of the choices there.
 */
export function Share({ text, url, label, post }: { text: string; url: string; label: string; post?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share(post ? { text: post } : { text, url }); } catch { /* closed the share sheet */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n${url}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this and send it on:", `${text} ${url}`);
    }
  };

  return (
    <div className={s.share}>
      <button type="button" className={s.btnInk} onClick={share}>{copied ? "Copied, now paste it" : label}</button>
      <a className={s.btnLine} target="_blank" rel="noopener" href={`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`}>WhatsApp</a>
      <a className={s.btnLine} target="_blank" rel="noopener" href={`https://x.com/intent/post?text=${post ? encodeURIComponent(post) : `${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`}`}>Post on X</a>
    </div>
  );
}
