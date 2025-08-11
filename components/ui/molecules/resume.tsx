import React from "react";
import { CloudDownloadIcon, EyeIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  Button,
  CardHeader,
} from "@/components/ui";

interface ResumeProps {
  title?: string;
  description?: string;
  year?: string;
  onDownload?: () => void;
  onPreview?: () => void;
}

export const Resume = ({
  title = "RESUME",
  description = "2025 CV",
  onDownload,
  onPreview,
}: ResumeProps) => {
  return (
    <Card className="shadow-none bg-white/20 flex flex-row items-center justify-between gap-4 w-full">
      <CardHeader className="flex flex-col-reverse gap-4 flex-1/2">
        <CardTitle>{title}</CardTitle>
        <CardDescription className="text-gray-400 text-sm">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex gap-4 items-center">
        <Button
          className="bg-transparent text-gray-400 cursor-pointer size-auto"
          onClick={onDownload}
          aria-label="Download resume"
        >
          <CloudDownloadIcon className="size-6" />
        </Button>
        <Button
          className="bg-transparent text-gray-400 cursor-pointer size-auto"
          onClick={onPreview}
          aria-label="Preview resume"
        >
          <EyeIcon className="size-6" />
        </Button>
      </CardContent>
    </Card>
  );
};
