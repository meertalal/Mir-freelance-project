import { useEffect, useRef, useState, type ReactNode } from "react";

type HomeDesktopCanvasProps = {
  baseWidth: number;
  children: ReactNode;
};

export default function HomeDesktopCanvas({
  baseWidth,
  children,
}: HomeDesktopCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(() => (
    typeof window === "undefined" ? 1 : Math.min(1, window.innerWidth / baseWidth)
  ));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const updateScale = () => {
      const nextScale = Math.min(1, container.clientWidth / baseWidth);
      setScale((current) => Math.abs(current - nextScale) < 0.001 ? current : nextScale);
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(container);
    return () => observer.disconnect();
  }, [baseWidth]);

  return (
    <div ref={containerRef} className="flex w-full justify-center overflow-hidden">
      <div className="shrink-0" style={{ width: baseWidth, zoom: scale }}>
        {children}
      </div>
    </div>
  );
}
