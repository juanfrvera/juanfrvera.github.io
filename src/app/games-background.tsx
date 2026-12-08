"use client";

import { useEffect, useRef, useState } from "react";

const artworkWidth = 1536;
const artworkHeight = 1024;
const panelWidth = 752;

// Crop inside the sprite gutters and use the colors near each panel's edges.
const panels = [
  { name: "arcade-icons", x: 8, y: 8, height: 313, topColor: "#171e38", bottomColor: "#18203a" },
  { name: "hex-terrain", x: 775, y: 8, height: 313, topColor: "#2d3f41", bottomColor: "#2d4141" },
  { name: "sailing-ships", x: 8, y: 335, height: 329, topColor: "#16223c", bottomColor: "#17253f" },
  { name: "astronauts", x: 775, y: 335, height: 329, topColor: "#171e36", bottomColor: "#17203b" },
  { name: "racing-cars", x: 8, y: 679, height: 336, topColor: "#222a4a", bottomColor: "#302d48" },
  { name: "pixel-landscape", x: 775, y: 679, height: 336, topColor: "#1c2243", bottomColor: "#1f2348" },
];

export default function GamesBackground({ active }: { active: boolean }) {
  const backgroundRef = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState({ left: 0, width: 0, height: 0 });

  useEffect(() => {
    const section = backgroundRef.current?.parentElement;
    if (!section) return;

    const measure = () => {
      const { left, height } = section.getBoundingClientRect();
      setLayout({ left, height, width: document.documentElement.clientWidth });
    };

    const observer = new ResizeObserver(measure);
    observer.observe(section);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const panelHeight = Math.max(320, Math.round(layout.width * 0.34));
  const gradientGap = Math.max(176, Math.round(layout.width * 0.15));
  const fadeLength = Math.round(panelHeight * 0.15);
  const stride = panelHeight + gradientGap;
  const panelCount = Math.ceil(layout.height / stride);
  const horizontalAnchor = layout.width < 768 ? 0.25 : 0.5;

  return (
    <div
      ref={backgroundRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 -z-10 overflow-hidden transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-85" : "opacity-0"}`}
      style={{
        left: -layout.left,
        width: layout.width,
        maskImage: "linear-gradient(to bottom, transparent, black 6rem, black calc(100% - 6rem), transparent)",
      }}
    >
      {Array.from({ length: panelCount }, (_, index) => {
        const panel = panels[index % panels.length];
        const nextPanel = panels[(index + 1) % panels.length];
        const separatorEnd = index + 1 < panelCount ? nextPanel.topColor : panel.bottomColor;
        const scale = Math.max(layout.width / panelWidth, panelHeight / panel.height);
        const left = (layout.width - panelWidth * scale) * horizontalAnchor - panel.x * scale;
        const top = (panelHeight - panel.height * scale) / 2 - panel.y * scale;

        return (
          <div
            key={index}
            style={{
              height: stride,
              // Hold the edge colors beneath the fades, then blend across the separator.
              backgroundImage: `linear-gradient(to bottom, ${panel.topColor} ${fadeLength}px, ${panel.bottomColor} ${panelHeight - fadeLength}px ${panelHeight}px, ${separatorEnd})`,
            }}
          >
            <div
              data-background-panel={panel.name}
              className="bg-[url(/games-backgrounds.webp)] bg-no-repeat"
              style={{
                height: panelHeight,
                backgroundSize: `${artworkWidth * scale}px ${artworkHeight * scale}px`,
                backgroundPosition: `${left}px ${top}px`,
                maskImage: `linear-gradient(to bottom, transparent, black ${fadeLength}px, black calc(100% - ${fadeLength}px), transparent)`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
