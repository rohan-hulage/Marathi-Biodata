import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const PAGE_WIDTH = 700; // Same as .scaled-page-content and the PDF page

type Props = {
  id?: string;
  children: ReactNode;
};

/** Shrinks or enlarges a full-size biodata page to the available width. */
export function ScaledPage({ id, children }: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 0, height: 0 });

  // Measured before the first paint, so the page never flashes empty
  useLayoutEffect(() => {
    const outer = outerRef.current;
    const content = contentRef.current;
    if (!outer || !content) return;

    const measure = () => {
      const scale = outer.clientWidth / PAGE_WIDTH;
      setSize({ scale, height: content.offsetHeight * scale });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(outer);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={outerRef}
      className="scaled-page"
      style={
        size.height ? { height: size.height, aspectRatio: "auto" } : undefined
      }
    >
      <div
        ref={contentRef}
        id={id}
        className="scaled-page-content"
        style={{ transform: `scale(${size.scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
