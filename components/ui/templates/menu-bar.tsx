"use client";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../shadcn";
import type { Entry } from "contentful";
import { AllContent } from "./all-content";
import { AboutContent } from "./about-content";
import { WorkContent } from "./work-content";
import { TypeExperienceSkeleton } from "@/contentful/types";

import { TabConfig, PortfolioData, PortfolioEntry, Profile } from "@/types";

import {
  transformProject,
  transformExperience,
  transformSocialLink,
  transformProfile,
  cn,
} from "@/lib";

const DEFAULT_TABS: TabConfig[] = [
  { value: "all", label: "All" },
  { value: "about", label: "About" },
  { value: "work", label: "Work" },
];

interface MenubarProps {
  tabs?: TabConfig[];
  className?: string;

  data: Promise<PortfolioEntry>;
}
export const Menubar = ({
  tabs = DEFAULT_TABS,
  className = "",
  data,
}: MenubarProps) => {
  const portfolioData = React.use(data)?.fields as PortfolioData;

  const projects = portfolioData.projects?.map(transformProject) ?? [];
  const workExperience = portfolioData.workExperience;
  const yearsOfExperience =
    (workExperience?.fields.yearsOfExperience as number) ?? 0;

  const experiences =
    (
      workExperience?.fields.experiences as Entry<TypeExperienceSkeleton>[]
    )?.map(transformExperience) ?? [];

  const socialLinks = portfolioData.socials?.map(transformSocialLink) ?? [];
  const profile = transformProfile(portfolioData.profile) as Profile;
  const location = portfolioData.location ?? "";
  const profileBanner = Array(7).fill(portfolioData.profileBanner?.fields);
  const downloadResumeLink = portfolioData.downloadableResumeLink ?? "";
  const previewResumeLink = portfolioData.previewResumeLink ?? "";
  const ContentComponents = {
    all: (
      <AllContent
        {...{
          experiences,
          projects,
          location,
          yearsOfExperience,
          profile,
          profileBanner,
          socialLinks,
          downloadResumeLink,
          previewResumeLink,
        }}
      />
    ),
    about: (
      <AboutContent
        {...{
          experiences,
          projects,
          location,
          yearsOfExperience,
          profile,
          profileBanner,
          socialLinks,
          downloadResumeLink,
          previewResumeLink,
        }}
      />
    ),
    work: (
      <WorkContent
        {...{
          experiences,
          projects,
          location,
          yearsOfExperience,
          profile,
          profileBanner,
          socialLinks,
          downloadResumeLink,
          previewResumeLink,
        }}
      />
    ),
  };

  return (
    <Tabs
      defaultValue={tabs[0].value}
      className={cn(
        "mx-auto grid grid-cols-1 md:gap-8 gap-5 w-full z-5",
        className
      )}
      persistStates={true}
    >
      <TabsList className="lg:max-w-[500px] w-full justify-evenly px-4 py-2 h-auto rounded-2xl bg-primary mx-auto">
        {tabs.map(({ value, label }) => (
          <TabsTrigger
            key={value}
            value={value}
            className="cursor-pointer px-4 py-2 flex-1 md:flex-none md:min-w-[120px] rounded-xl data-[state=active]:!bg-secondary data-[state=active]:shadow-sm"
          >
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map(({ value }) => (
        <TabsContent
          key={value}
          value={value}
          className="w-full grid grid-cols-1 md:gap-6 gap-4"
        >
          {ContentComponents[value as keyof typeof ContentComponents]}
        </TabsContent>
      ))}
    </Tabs>
  );
};
