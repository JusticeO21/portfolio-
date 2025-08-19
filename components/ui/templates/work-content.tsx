import { ContentProps } from "@/types";
import {
  ExperienceCard,
  ProjectCard,
  Profile,
  ProfileBanner,
  Resume,
  ThemeControls,
  Map,
} from "@/components/ui";
import { Links } from "../organisms/links";
import { Blur } from "./about-content";

export const WorkContent = ({
  experiences,
  projects,
  location,
  yearsOfExperience,
  profile,
  profileBanner,
  socialLinks,
  downloadResumeLink,
  previewResumeLink,
}: ContentProps) => {
  return (
    <>
      <div className="w-full columns-1 lg:columns-2 gap-4 md:gap-6">
        <ExperienceCard
          yearsOfExperience={yearsOfExperience}
          description="Experience"
          experiences={experiences}
          className="break-inside-avoid mb-6"
        />
        <div className="grid grid-cols-1 gap-6 mb-6">
          <Resume
            downloadResumeLink={downloadResumeLink}
            previewResumeLink={previewResumeLink}
          />
        </div>
        {projects.map((project, index) => (
          <ProjectCard
            key={`project-${index}`}
            {...project}
            className="break-inside-avoid mb-6"
          />
        ))}
      </div>
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Links socialLinks={socialLinks} />
        <div className="grid grid-cols-1 gap-6">
          <Profile {...profile} />
          <ProfileBanner items={profileBanner} />
          <ThemeControls />
        </div>
        <Blur />
      </div>
      <div className="w-full h-[200px] relative flex justify-center items-center">
        <Map location={location} />
        <Blur />
      </div>
    </>
  );
};
