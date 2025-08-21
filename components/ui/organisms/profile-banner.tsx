"use client";

import { InfiniteCarousel } from "../molecules";
import { LoaderIcon } from "lucide-react";
import React from "react";
import { cn } from "@/lib";

interface ProfileItem {
  name: string;
  title: string;
  icon?: React.ReactNode;
}

interface ProfileBannerProps {
  items?: ProfileItem[];
  itemsCount?: number;
  className?: string;
  carouselClassName?: string;
  itemClassName?: string;
  speed?: "slow" | "medium" | "fast";
  variant?: "default" | "minimal";
}

const DEFAULT_ITEM: ProfileItem = {
  name: "justice",
  title: "frontend-dev",
  icon: <LoaderIcon size={10} className="animate-spin" />,
};

const SPEED_VARIANTS = {
  slow: 50,
  medium: 30,
  fast: 15,
};

const ProfileItem = ({
  name,
  title,
  icon = DEFAULT_ITEM.icon,
  className,
}: ProfileItem & { className?: string }) => {
  return (
    <div
      className={cn(
        "w-full flex flex-1 gap-2 items-center px-2 text-secondary-foreground",
        className
      )}
    >
      <span className="font-thin tracking-wider">
        {name.toUpperCase()}
      </span>
      {icon}
      <span className="font-bold whitespace-nowrap tracking-wider">
        {title.toUpperCase()}
      </span>
    </div>
  );
};

export const ProfileBanner = ({
  items: propItems,
  itemsCount = 7,
  className = "",
  carouselClassName = "",
  itemClassName = "",
  speed = "medium",
  variant = "default",
}: ProfileBannerProps) => {
  const items = React.useMemo(() => {
    if (propItems && propItems.length > 0) {
      return propItems.map((item) => ({
        ...DEFAULT_ITEM,
        ...item,
        icon: item.icon || DEFAULT_ITEM.icon,
      }));
    }
    return Array(itemsCount).fill(DEFAULT_ITEM);
  }, [propItems, itemsCount]);
  const speedValue = SPEED_VARIANTS[speed];

  return (
    <div
      className={cn(
        "w-full bg-primary rounded-2xl p-3 overflow-hidden",
        {
          "bg-transparent p-0": variant === "minimal",
          "border border-border": variant === "minimal",
        },
        className
      )}
    >
      <InfiniteCarousel
        items={items}
        renderItem={(item: ProfileItem, index) => (
          <ProfileItem
            {...item}
            key={`profile-item-${index}`}
            className={itemClassName}
          />
        )}
        className={cn("flex-shrink-0", carouselClassName)}
        speed={speedValue}
      />
    </div>
  );
};
