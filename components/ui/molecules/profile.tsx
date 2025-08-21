import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import Image from "next/image";
import { cn } from "@/lib";
interface ProfileProps {
  avatarSrc: string;
  avatarAlt: string;
  name?: string;
  description: string;
  currentRole: string;
  className?: string;
}

export const Profile = ({
  avatarSrc,
  avatarAlt,
  name,
  description,
  currentRole,
  className = "",
}: ProfileProps) => {
  return (
    <Card
      className={cn(
        "bg-primary shadow-none text-secondary-foreground",
        className
      )}
    >
      <CardHeader className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative md:size-35 size-24 rounded-full overflow-hidden">
          <Image
            src={avatarSrc}
            alt={avatarAlt}
            fill
            priority
            sizes="(max-width: 100px) 100vw, 96px"
            className="object-cover"
          />
        </div>
        <CardTitle className="text-2xl md:text-4xl font-medium">
          {name}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-secondary-foreground">{description}</p>
        <p className="text-secondary-foreground">{currentRole}</p>
      </CardContent>
    </Card>
  );
};
