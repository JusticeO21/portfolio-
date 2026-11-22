import React from "react";
import { Card, CardContent, StackList } from "@/components/ui";
import { cn } from "@/lib";

interface StackIcon {
  icon: React.ReactNode;
  name: string;
}

import {
  NextIcon,
  ReactIcon,
  SupabaseIcon,
  TailwindIcon,
  TypeScriptIcon,
  ShadcnIcon,
  JestIcon,
  MongoDBIcon,
  ContentfulIcon,
  JiraIcon,
  JavaScriptIcon,
  RechartsIcon,
  ZustandIcon,
  ZodIcon,
  TanStackQueryIcon,
  FastAPIIcon,
  PythonIcon,
  LangChainIcon,
  LangGraphIcon,
  ChromaDBIcon,
  RedisIcon,
  SQLAlchemyIcon,
  OllamaIcon,
  OpenAIIcon,
  AnthropicIcon,
  PandasIcon,
  DockerIcon,
  PlaywrightIcon,
  MakeIcon,
} from "@/components/icons";

const STACKS: StackIcon[] = [
  { icon: <ReactIcon />, name: "React" },
  { icon: <TailwindIcon />, name: "Tailwind CSS" },
  { icon: <JavaScriptIcon />, name: "JavaScript" },
  { icon: <NextIcon />, name: "Next.js" },
  { icon: <TypeScriptIcon />, name: "TypeScript" },
  { icon: <ShadcnIcon />, name: "shadcn/ui" },
  { icon: <ContentfulIcon />, name: "Contentful" },
  { icon: <SupabaseIcon />, name: "Supabase" },
  { icon: <JiraIcon />, name: "Jira" },
  { icon: <JestIcon />, name: "Jest" },
  { icon: <MongoDBIcon />, name: "Mongoose" },
  { icon: <RechartsIcon />, name: "Recharts" },
  { icon: <ZustandIcon />, name: "Zustand" },
  { icon: <ZodIcon />, name: "Zod" },
  { icon: <TanStackQueryIcon />, name: "TanStack Query" },
  { icon: <FastAPIIcon />, name: "FastAPI" },
  { icon: <PythonIcon />, name: "Python" },
  { icon: <LangChainIcon />, name: "LangChain" },
  { icon: <LangGraphIcon />, name: "LangGraph" },
  { icon: <ChromaDBIcon />, name: "ChromaDB" },
  { icon: <RedisIcon />, name: "Redis" },
  { icon: <SQLAlchemyIcon />, name: "SQLAlchemy" },
  { icon: <OllamaIcon />, name: "Ollama" },
  { icon: <OpenAIIcon />, name: "OpenAI" },
  { icon: <AnthropicIcon />, name: "Anthropic" },
  { icon: <PandasIcon />, name: "Pandas" },
  { icon: <DockerIcon />, name: "Docker" },
  { icon: <PlaywrightIcon />, name: "Playwright" },
  { icon: <MakeIcon />, name: "Make.com" },
];

const DEFAULT_ICON_PROPS = {
  size: 35,
};

type StacksCardProps = {
  className?: string;
  title?: string;
  subtitle?: string;
};

export const StacksCard = ({
  className,
  title = "STACKS",
  subtitle = "CURRENTLY USING",
}: StacksCardProps) => {
  const processedStacks = STACKS.map((stack) => ({
    ...stack,
    icon: React.cloneElement(stack.icon as React.ReactElement, {
      ...DEFAULT_ICON_PROPS,
      key: stack.name,
    }),
  }));

  return (
    <Card
      className={cn(
        "shadow-none bg-primary gap-8 py-8 w-full h-full",
        className
      )}
    >
      <div className="flex items-center justify-center p-3 overflow-hidden rounded-2xl w-full">
        <StackList
          stacks={processedStacks.map((s) => s.icon)}
          aria-label="Technology stack icons"
        />
      </div>
      <CardContent className="gap-2 flex flex-col">
        <span className="text-secondary-foreground text-sm">{subtitle}</span>
        <span className="font-bold">{title}</span>
      </CardContent>
    </Card>
  );
};
