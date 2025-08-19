import React from "react";
import { ArrowBigDownDash, Eye } from "lucide-react";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardHeader,
} from "@/components/ui";

interface ResumeProps {
  title?: string;
  description?: string;
  year?: string;
  downloadResumeLink?: string;
  previewResumeLink?: string;
}

export const Resume = ({
  title = "RESUME",
  description = "2025 CV",
  downloadResumeLink = "",
  previewResumeLink = "",
}: ResumeProps) => {
  return (
    <Card className="shadow-none bg-primary flex flex-row items-center justify-between gap-4 w-full">
      <CardHeader className="flex flex-col-reverse gap-4 flex-1/2">
        <CardTitle>{title}</CardTitle>
        <CardDescription className="text-secondary-foreground text-sm">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex gap-4 items-center">
        <a
          target="_blank"
          download
          rel="noopener noreferrer"
          href={downloadResumeLink}
          className="bg-transparent text-secondary-foreground cursor-pointer size-auto p-1.5"
          aria-label="Download resume"
        >
          <ArrowBigDownDash className="size-8" />
        </a>
        <a
          href={previewResumeLink}
          target="blank"
          className="bg-transparent text-secondary-foreground cursor-pointer size-auto"
          aria-label="Preview resume"
        >
          <Eye className="size-8" />
        </a>
      </CardContent>
    </Card>
  );
};
