"use client";

import { useRef, useState } from "react";
import type { Locale } from "@/data/portfolio-locales";

export function ShareCard({ name, locale }: { name: string; locale: Locale }) {
  const fa = locale === "fa";
  const title = fa ? "اشتراک‌گذاری کارت" : "Share card";
  const dialog = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [url, setUrl] = useState("");
  const [canShare, setCanShare] = useState(false);
  const [qrFailed, setQrFailed] = useState(false);
  const [status, setStatus] = useState("");

  async function openDialog() {
    const link = window.location.origin + window.location.pathname;
    setUrl(link);
    setCanShare(typeof navigator.share === "function");
    setStatus("");
    setQrFailed(false);
    dialog.current?.showModal();
    try {
      const { toCanvas } = await import("qrcode");
      await toCanvas(canvas.current, link, { width: 440, color: { dark: "#121e28" } });
    } catch {
      setQrFailed(true);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus(fa ? "لینک کپی شد" : "Link copied");
    } catch {
      setStatus(fa ? "لینک بالا را انتخاب و کپی کنید." : "Select the link above to copy it manually.");
    }
  }

  async function shareLink() {
    try {
      await navigator.share({ title: name, url });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        setStatus(fa ? "اشتراک‌گذاری ممکن نیست. لینک را کپی کنید." : "Sharing unavailable. Try copying the link.");
      }
    }
  }

  return (
    <>
      <button className="business-circle" type="button" aria-label={title} aria-haspopup="dialog" onClick={openDialog}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="18" cy="5" r="3" />
          <circle cx="18" cy="19" r="3" />
          <circle cx="5" cy="12" r="3" />
          <path d="m7.6 10.6 7.8-4.2m-7.8 7.2 7.8 4.2" />
        </svg>
      </button>
      <dialog className="business-dialog" ref={dialog} aria-labelledby="share-title">
        <button className="business-circle" type="button" aria-label={fa ? "بستن" : "Close"} onClick={() => dialog.current?.close()}>
          <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m6 6 12 12M6 18 18 6" />
          </svg>
        </button>
        <h2 id="share-title">{title}</h2>
        <canvas ref={canvas} hidden={qrFailed} role="img" aria-label={fa ? `کد QR کارت ${name}` : `QR code for ${name}’s card`} />
        <p dir="ltr">{url}</p>
        <div className="business-actions">
          <button type="button" onClick={copyLink}>{fa ? "کپی لینک" : "Copy link"}</button>
          {canShare && <button type="button" onClick={shareLink}>{fa ? "اشتراک‌گذاری" : "Share"}</button>}
        </div>
        <p role="status">{status}</p>
      </dialog>
    </>
  );
}
