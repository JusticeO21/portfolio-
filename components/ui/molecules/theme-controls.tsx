"use client";
import React, { useEffect, useState } from "react";
import { Card, CardContent, Button } from "@/components/ui";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export const ThemeControls = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const themeButtons = [
    {
      value: "light",
      Icon: Sun,
      activeClass: "shadow-lg bg-white",
      iconClass: "group-hover:fill-amber-400 group-hover:text-amber-400",
    },
    {
      value: "dark",
      Icon: Moon,
      activeClass: "shadow-lg bg-black",
      iconClass: "",
    },
  ];

  const baseButtonClass = `
    hover:bg-transparent group py-5 bg-transparent shadow-none
    flex-1 text-gray-400 cursor-pointer size-auto text-center
  `;

  const baseIconClass = `
    size-8 transition-transform duration-400
    group-hover:rotate-360
  `;

  if (!mounted) {
    // Return a skeleton loader or null while waiting for client-side mount
    return (
      <Card className="shadow-none bg-white/20 w-full p-2">
        <CardContent className="flex gap-1 items-center w-full p-0 bg-transparent">
          {themeButtons.map(({ value }) => (
            <Button
              key={value}
              className={`${baseButtonClass} opacity-0`}
              aria-hidden="true"
            >
              <div className={`${baseIconClass} invisible`} />
            </Button>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-none bg-white/20 w-full p-2 dark:bg-black/20">
      <CardContent className="flex gap-1 items-center w-full p-0 bg-transparent">
        {themeButtons.map(({ value, Icon, activeClass, iconClass }) => (
          <Button
            key={value}
            onClick={() => setTheme(value)}
            className={`${baseButtonClass} ${
              theme === value ? activeClass : ""
            }`}
            aria-label={`Set ${value} theme`}
          >
            <Icon className={`${baseIconClass} ${iconClass}`} />
          </Button>
        ))}
      </CardContent>
    </Card>
  );
};
