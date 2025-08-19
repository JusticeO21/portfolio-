import type { Entry, EntryFieldTypes } from "contentful";
import {
  TypePortfolioSkeleton,
  TypeProfileSkeleton,
  TypeProjectCardSkeleton,
  TypeSocialLinksSkeleton,
  TypeExperienceSkeleton,
  TypeProfileBannerSkeleton,
} from "@/contentful/types";

export type TabConfig = {
  value: string;
  label: string;
};

export type Experience = {
  role: string;
  company: string;
  date: string;
  outdated: boolean;
};

export type Project = {
  title: string;
  image: string;
  link: string;
  stack: string[];
  companyName: string;
};

export type Profile = {
  avatarSrc: string;
  avatarAlt: string;
  name?: string;
  description: string;
  currentRole: string;
};

export type ProfileBannerItem = {
  name: string;
  title: string;
  icon?: React.ReactNode;
};

export type SocialLink = {
  url: string;
  platform: string;
};

export type ContentProps = {
  experiences: Experience[];
  projects: Project[];
  location: string;
  yearsOfExperience: number;
  profile: Profile;
  profileBanner?: ProfileBannerItem[];
  socialLinks?: SocialLink[];
  downloadResumeLink: string;
  previewResumeLink: string;
};

interface TypeWorkExperienceSkeleton {
  contentTypeId: "workExperience";
  fields: {
    yearsOfExperience: EntryFieldTypes.Integer;
    description?: EntryFieldTypes.Text;
    experiences: EntryFieldTypes.Array<
      EntryFieldTypes.EntryLink<TypeExperienceSkeleton>
    >;
  };
}

export type PortfolioEntry = Entry<TypePortfolioSkeleton>;
export type PortfolioData = {
  projects?: Entry<TypeProjectCardSkeleton>[];
  workExperience?: Entry<TypeWorkExperienceSkeleton>;
  socials?: Entry<TypeSocialLinksSkeleton>[];
  profile?: Entry<TypeProfileSkeleton>;
    location?: string;
    downloadableResumeLink: string;
    previewResumeLink: string;
  profileBanner?: Entry<TypeProfileBannerSkeleton>;
};
