import { ContentProps } from "@/types";
import {
  ExperienceCard,
  ProjectCard,
  Profile,
  ProfileBanner,
  Resume,
  ThemeControls,
  Map,
  StacksCard,
} from "@/components/ui";
import { Socials } from "../organisms/links";

export const Blur = () => (
  <div className="absolute inset-0 bg-secondary/50 backdrop-blur-[0.3px] pointer-events-none rounded-2xl" />
);

export const AboutContent = ({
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
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1.7fr] gap-4 md:gap-6">
        <Profile {...profile} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
          <Socials socialLinks={socialLinks} />
          <div className="w-full h-[170px] lg:h-full relative flex justify-center items-center">
            <Map location={location} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1.3fr)] gap-4 md:gap-6 relative">
        <StacksCard />
        <div className="relative grid grid-cols-1 gap-4 md:gap-6">
          <ProfileBanner items={profileBanner} />
          <Resume
            downloadResumeLink={downloadResumeLink}
            previewResumeLink={previewResumeLink}
          />
          <ThemeControls />
          <Blur />
        </div>
      </div>
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <ExperienceCard
          yearsOfExperience={yearsOfExperience}
          description="Experience"
          experiences={experiences}
        />
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} {...project} />
        ))}
        <Blur />
      </div>
    </>
  );
};
