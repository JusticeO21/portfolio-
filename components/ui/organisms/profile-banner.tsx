"use client";
import { InfiniteCarousel } from "../molecules";
import { ComponentIcon } from "lucide-react";
import React from "react";

interface ItemProps {
  name: string;
  title: string;
}

const DEFAULT_ITEMS_COUNT = 7;
const DEFAULT_ITEM = { name: "justice", title: "frontend-dev" };

const Item = ({ name, title }: ItemProps) => {
  return (
    <div className="w-full flex flex-1 gap-2 items-center">
      <span>{name.toUpperCase()}</span>
      <ComponentIcon size={10} className="animate-spin" />
      <span className="font-bold whitespace-nowrap">{title.toUpperCase()}</span>
    </div>
  );
};

export const ProfileBanner = ({
  itemsCount = DEFAULT_ITEMS_COUNT,
}: {
  itemsCount?: number;
}) => {
  const items = React.useMemo(
    () => Array(itemsCount).fill(DEFAULT_ITEM),
    [itemsCount]
  );

  return (
    <div className="w-full bg-white/30 rounded-2xl p-3 overflow-hidden">
      <InfiniteCarousel
        items={items}
        renderItem={(item: ItemProps, index) => (
          <Item {...item} key={`profile-item-${index}`} />
        )}
        className="flex-shrink-0"
      />
    </div>
  );
};
