"use client";

import { useEffect, useRef, useState } from "react";

export function JotformFrame({
  title,
  src,
  minimumWidth,
}: {
  title: string;
  src: string;
  minimumWidth?: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState<number>();
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!URL.canParse(src)) return;
    const { origin } = new URL(src);

    function resizeFrame(event: MessageEvent) {
      if (
        event.source !== iframe.current?.contentWindow ||
        event.origin !== origin ||
        typeof event.data !== "string"
      ) {
        return;
      }

      const [command, value] = event.data.split(":");
      const nextHeight = Number(value);
      if (command === "setHeight" && Number.isSafeInteger(nextHeight) && nextHeight > 0) {
        setHeight(nextHeight);
      }
    }

    window.addEventListener("message", resizeFrame);
    return () => window.removeEventListener("message", resizeFrame);
  }, [src]);

  useEffect(() => {
    if (!minimumWidth || !container.current) return;

    // Keep fixed-width Jotform widgets within the visible frame on narrow screens.
    const observer = new ResizeObserver(([entry]) => {
      setZoom(Math.min(1, entry.contentRect.width / minimumWidth));
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [minimumWidth]);

  return (
    <div ref={container}>
      <iframe
        ref={iframe}
        title={title}
        src={src}
        className="block min-h-[85vh] w-full border-0"
        style={{ height, width: zoom < 1 ? minimumWidth : undefined, zoom }}
        loading="lazy"
        allow="geolocation; microphone; camera; fullscreen"
      />
    </div>
  );
}
