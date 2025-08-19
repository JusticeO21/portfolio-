"use client";

import { useAnimationFrame } from "framer-motion";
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
  speed = 20,
  direction = "left",
  className = "",
  itemClassName = "",
}: InfiniteCarouselProps<T>) {
  const baseX = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useAnimationFrame((t, delta) => {
    if (!containerRef.current) return;

    const movement = (delta / 1000) * speed * (direction === "left" ? -1 : 1);
    baseX.current += movement;

    const scrollWidth = containerRef.current.scrollWidth / 2;
    if (Math.abs(baseX.current) >= scrollWidth) {
      baseX.current = 0;
    }

    containerRef.current.style.transform = `translateX(${baseX.current}px)`;
  });

  const slides = [...items, ...items];

  return (
    <div className={`overflow-hidden ${className}`}>
      <div ref={containerRef} className="flex gap-4">
        {slides.map((item, i) => (
          <div key={`${i}-`} className={itemClassName}>
            {renderItem(item, i)}
          </div>
        ))}
      </div>
    </div>
  );
}
