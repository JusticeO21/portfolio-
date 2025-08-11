"use client";

import { useAnimationFrame } from "motion/react";
import { useRef, ReactNode } from "react";

interface InfiniteCarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => ReactNode;
  speed?: number;
  direction?: "left" | "right";
  className?: string;
  itemClassName?: string;
}

export function InfiniteCarousel<T>({
  items,
  renderItem,
  speed = 70,
  direction = "left",
  className = "",
  itemClassName = "",
}: InfiniteCarouselProps<T>) {
  const baseX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((t, delta) => {
    if (!containerRef.current) return;

    // Calculate movement based on direction
    const movement = (delta / 1000) * speed * (direction === "left" ? -1 : 1);
    baseX.current += movement;

    // Snap back when we've scrolled halfway to avoid visible gaps
    const scrollWidth = containerRef.current.scrollWidth / 2;
    if (Math.abs(baseX.current) >= scrollWidth) {
      baseX.current = 0;
    }

    containerRef.current.style.transform = `translateX(${baseX.current}px)`;
  });

  // Double the items to ensure seamless looping
  const slides = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={containerRef} className="flex gap-4">
        {slides.map((item, i) => (
          <div key={`${i}-${JSON.stringify(item)}`} className={itemClassName}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}
