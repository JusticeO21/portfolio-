import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../shadcn";
import { About } from "@/components/ui";

const TABS = [
  { value: "all", label: "All" },
  { value: "about", label: "About" },
  { value: "work", label: "Work" },
];

export const Menubar = () => {
  return (
    <Tabs defaultValue={TABS[0].value} className="mx-auto gap-8">
      <TabsList className="min-w-[400px] justify-evenly px-4 py-2 h-auto rounded-2xl bg-white/20 mx-auto">
        {TABS.map(({ value, label }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="cursor-pointer px-4 py-2 rounded-xl data-[state=active]:bg-white/50 data-[state=active]:shadow-xs"
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="all" className="w-full">
        <About />
      </TabsContent>
    </Tabs>
  );
};
