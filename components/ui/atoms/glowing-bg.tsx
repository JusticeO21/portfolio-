"use client";

import { motion, Variants } from "framer-motion";
import { useTheme } from "next-themes";

type ColorPalette = {
  primary: string;
  secondary: string;
  glow: string;
};

const LIGHT_COLORS: ColorPalette = {
  primary: "rgba(99, 102, 241, 0.3)",
  secondary: "rgba(255, 255, 255, 1)",
  glow: "rgba(255, 255, 255, 1)",
};

const DARK_COLORS: ColorPalette = {
  primary: "rgba(99, 102, 241, 0.5)",
  secondary: "rgba(167, 139, 250, 1)",
  glow: "rgba(196, 181, 253, 0.9)",
};

const LINE_COUNT = 5;
const ANIMATION_DURATION = 25;
const LINE_DELAY_FACTOR = 0.5;

const verticalLineVariants: Variants = {
  hidden: { opacity: 1 },
  visible: (i: number) => ({
    // opacity: [0.5, 1, 0.5],
    y: ["0%", "100%", "0%"],
    transition: {
      duration: ANIMATION_DURATION,
      delay: i * LINE_DELAY_FACTOR,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
};

const horizontalLineVariants: Variants = {
  hidden: { opacity: 1 },
  visible: (i: number) => ({
    // opacity: [0.5, 1, 0.5],
    x: ["0%", "100%", "0%"],
    transition: {
      duration: ANIMATION_DURATION,
      delay: i * LINE_DELAY_FACTOR,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }),
};

const GlowingLine = ({
  direction,
  index,
  colors,
}: {
  direction: "vertical" | "horizontal";
  index: number;
  colors: ColorPalette;
}) => {
  const isVertical = direction === "vertical";
  const variants = isVertical ? verticalLineVariants : horizontalLineVariants;
  const gradient = isVertical
    ? `linear-gradient(to bottom, transparent, ${colors.secondary}, transparent)`
    : `linear-gradient(to right, transparent, ${colors.secondary}, transparent)`;

  return (
    <motion.div
      key={`${direction}-${index}`}
      className={`relative ${isVertical ? "w-px h-full" : "h-px w-full"}`}
      initial="hidden"
      animate="visible"
      custom={index}
      variants={variants}
    >
      <div className="absolute inset-0 bg-primary/50 rounded-full" />
      <motion.div
        className={`absolute ${
          isVertical ? "left-0 w-full h-12" : "top-0 w-12 h-full"
        } rounded-full`}
        style={{
          background: gradient,
          boxShadow: `0 0 10px ${colors.glow}, 0 0 20px ${colors.glow}`,
        }}
      />
    </motion.div>
  );
};

export const GlowingBg = () => {
  const { theme } = useTheme();
  const colors = theme === "dark" ? DARK_COLORS : LIGHT_COLORS;

  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none">
      {/* Vertical lines */}
      <div className="absolute inset-0 flex justify-evenly">
        {Array.from({ length: LINE_COUNT }).map((_, i) => (
          <GlowingLine
            key={`v-${i}`}
            direction="vertical"
            index={i}
            colors={colors}
          />
        ))}
      </div>

      {/* Horizontal lines */}
      <div className="absolute inset-0 flex flex-col justify-evenly">
        {Array.from({ length: LINE_COUNT }).map((_, i) => (
          <GlowingLine
            key={`h-${i}`}
            direction="horizontal"
            index={i}
            colors={colors}
          />
        ))}
      </div>
    </div>
  );
};
