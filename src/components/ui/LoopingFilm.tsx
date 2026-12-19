"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ProjectFilm } from "@/data/projects";
import { cn } from "@/lib/cn";

type LoopingFilmProps = {
  film: ProjectFilm;
  /** The still shown before the film loads, and instead of it for reduced motion. */
  still: ReactNode;
  /** "small" always loads the 960px film, for cards. */
  size?: "large" | "small";
  className?: string;
};

// Plays a muted loop only while it is on screen. The film is not requested
// until it comes near the viewport, and never when reduced motion is set.
export function LoopingFilm({
  film,
  still,
  size = "large",
  className,
}: LoopingFilmProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [motionOk, setMotionOk] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const update = () => setMotionOk(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = wrapper.current;
    if (!element || !motionOk) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setNear(true);
        setVisible(entry.intersectionRatio > 0.15);
      },
      { rootMargin: "300px 0px", threshold: [0, 0.15] },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [motionOk]);

  useEffect(() => {
    const element = video.current;
    if (!element) return;

    if (motionOk && visible && !paused) {
      element.play().catch(() => setPlaying(false));
    } else {
      element.pause();
    }
  }, [motionOk, visible, paused, near]);

  const showFilm = motionOk && near;

  return (
    <div ref={wrapper} className={cn("relative overflow-hidden", className)}>
      {still}
      {showFilm && (
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="auto"
          poster={size === "small" ? film.smallPoster : film.poster}
          aria-hidden
          onPlaying={() => setPlaying(true)}
          className={cn(
            "absolute inset-0 size-full object-cover transition-opacity duration-300",
            playing ? "opacity-100" : "opacity-0",
          )}
        >
          {size === "large" && (
            <source
              src={film.src}
              type="video/mp4"
              media="(min-width: 768px)"
            />
          )}
          <source src={film.smallSrc} type="video/mp4" />
        </video>
      )}
      {showFilm && (
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          aria-pressed={paused}
          className="absolute right-3 bottom-3 z-10 flex size-11 items-center justify-center rounded-full bg-canvas/80 text-fg backdrop-blur transition-colors hover:bg-canvas"
        >
          {paused ? (
            <Play aria-hidden size={18} />
          ) : (
            <Pause aria-hidden size={18} />
          )}
          <span className="sr-only">Pause the film</span>
        </button>
      )}
    </div>
  );
}
