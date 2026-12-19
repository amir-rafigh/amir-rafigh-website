"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { introduction } from "../../data/introduction";
import styles from "../../styles/hero.module.css";

export default function NfcDemo() {
  const { demo } = introduction;
  const [unavailable, setUnavailable] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const element = stage.current!;
    let active = true;
    let visible = false;
    let ready = false;
    function sync() {
      if (active) setPlaying(ready && visible && !document.hidden);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.4;
      sync();
    }, { threshold: 0.4 });
    observer.observe(element);
    document.addEventListener("visibilitychange", sync);
    Promise.allSettled(Array.from(element.querySelectorAll("img"), img => img.decode()))
      .then(() => {
        ready = true;
        sync();
      });
    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  function toggle() {
    for (const animation of stage.current!.getAnimations({ subtree: true })) {
      if (finished) animation.currentTime = 0;
      else animation.finish();
    }
    setFinished(!finished);
  }

  return (
    <div className={styles.demo}>
      <div ref={stage} className={styles.stage} data-playing={playing} data-unavailable={unavailable} dir="ltr" aria-hidden="true">
        <div className={styles.card} onAnimationEnd={event => {
          if (event.target === event.currentTarget) setFinished(true);
        }}>
          <Image src="/nfc-card/card.webp" alt="" width={600} height={400} loading="eager" unoptimized />
        </div>
        <div className={styles.waves}><i /><i /></div>
        <div className={styles.phone}>
          <div className={styles.screen}>
            <Image src="/nfc-card/home.webp" alt="" fill unoptimized loading="eager" />
            <div className={styles.alert} lang="en">
              <div><strong>{demo.notification}</strong><span>{demo.time}</span></div>
              {demo.message}
              <i className={styles.tap} />
            </div>
            <Image src="/nfc-card/profile.webp" width={887} height={1774} alt=""
              className={styles.profile} unoptimized loading="eager" onError={() => setUnavailable(true)} />
          </div>
          <Image src="/nfc-card/frame.webp" alt="" width={640} height={1211}
            className={styles.frame} unoptimized loading="eager" />
        </div>
      </div>
      <button type="button" className={styles.control} onClick={toggle}>
        <span aria-hidden="true">{finished ? "↻" : "»"}</span>
        {finished ? demo.replay : demo.skip}
      </button>
    </div>
  );
}
