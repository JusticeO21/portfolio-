import type { Asset, Entry } from "contentful";
import { Experience, Project, SocialLink, Profile } from "@/types";
import {
  TypeProfileSkeleton,
  TypeProjectCardSkeleton,
  TypeSocialLinksSkeleton,
  TypeExperienceSkeleton,
} from "@/contentful/types";

export const transformProject = (
  project: Entry<TypeProjectCardSkeleton>
): Project => {
  const image = project.fields.projectImage as Asset;
  return {
    title: project.fields.projectName,
    image: `https:${image?.fields.file?.url}`,
    link: project.fields.projectLink,
    stack: project.fields.projectStack,
    companyName: project.fields.projectCompany,
  } as Project;
};

export const transformExperience = (
  experience: Entry<TypeExperienceSkeleton>
): Experience =>
  ({
    role: experience.fields.role,
    company: experience.fields.company,
    date: experience.fields.date,
    outdated: experience.fields.oudated,
  } as Experience);

export const transformSocialLink = (
  social: Entry<TypeSocialLinksSkeleton>
): SocialLink =>
  ({
    url: social.fields.url,
    platform: social.fields.platform,
  } as SocialLink);

export const transformProfile = (
  profileData?: Entry<TypeProfileSkeleton>
): Profile | undefined => {
  if (!profileData) return undefined;
  const image = profileData.fields.profileImage as Asset;
  return {
    avatarSrc: `https:${image?.fields.file?.url}`,
    avatarAlt: image?.fields.title,
    name: profileData.fields.name,
    description: profileData.fields.shortIntro,
    currentRole: profileData.fields.role,
  } as Profile;
};
