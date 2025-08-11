import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/shadcn/avatar";

interface ProfileProps {
  avatarSrc?: string;
  avatarAlt?: string;
  name?: string;
  title?: string;
  description?: string;
  currentRole?: string;
}

const DEFAULT_AVATAR = "https://github.com/shadcn.png";
const DEFAULT_AVATAR_ALT = "@shadcn";
const DEFAULT_NAME = "Justice Owusu";
const DEFAULT_TITLE = "NSP Front-end Engineer";
const DEFAULT_COMPANY = "Amalitech";
const DEFAULT_DESCRIPTION =
  "I am passionate about building beautiful and functional user interfaces";

export const Profile = ({
  avatarSrc = DEFAULT_AVATAR,
  avatarAlt = DEFAULT_AVATAR_ALT,
  name = DEFAULT_NAME,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  currentRole = `Currently work at ${DEFAULT_COMPANY} as ${DEFAULT_TITLE}`,
}: ProfileProps) => {
  return (
    <Card className="bg-white/20 shadow-none">
      <CardHeader className="flex items-center gap-4">
        <Avatar className="size-35 rounded-full">
          <AvatarImage src={avatarSrc} alt={avatarAlt} />
          <AvatarFallback>
            {name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-4xl font-medium">{name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p>{description}</p>
        <p>{currentRole}</p>
      </CardContent>
    </Card>
  );
};
