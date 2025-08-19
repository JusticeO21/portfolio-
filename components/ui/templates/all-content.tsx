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
import { Socials, Links } from "../organisms/links";

export const AllContent = ({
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
        <ProfileBanner className="lg:hidden" items={profileBanner} />
        <Profile {...profile} />
        <div className="grid grid-cols-1 gap-4 md:gap-6">
          <ProfileBanner className="hidden lg:block" items={profileBanner} />
          <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1.7fr] gap-4 md:gap-6">
            <div className="hidden w-full h-full relative lg:flex justify-center items-center">
              <Map location={location} />
            </div>
            <div className="grid grid-cols-1 gap-6">
              <Resume
                downloadResumeLink={downloadResumeLink}
                previewResumeLink={previewResumeLink}
              />
              <ThemeControls />
            </div>
            <div className="w-full h-[170px] relative flex lg:hidden justify-center items-center">
              <Map location={location} />
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <Links className="lg:grid hidden" socialLinks={socialLinks} />
        <Socials className="lg:hidden gap-4" socialLinks={socialLinks} />
        <StacksCard className="lg:hidden" />
        <ExperienceCard
          yearsOfExperience={yearsOfExperience}
          description="Experience"
          experiences={experiences}
        />
        {projects.map((project, index) => (
          <ProjectCard key={`project-${index}`} {...project} />
        ))}
      </div>
    </>
  );
};
