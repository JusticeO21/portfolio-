import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypePortfolioFields {
  profile: EntryFieldTypes.EntryLink<EntrySkeletonType>;
  socials: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<EntrySkeletonType>>;
  workExperience: EntryFieldTypes.EntryLink<EntrySkeletonType>;
  projects: EntryFieldTypes.Array<EntryFieldTypes.EntryLink<EntrySkeletonType>>;
  profileBanner?: EntryFieldTypes.EntryLink<EntrySkeletonType>;
  title?: EntryFieldTypes.Symbol;
  location?: EntryFieldTypes.Text;
  downloadableResumeLink?: EntryFieldTypes.Symbol;
  previewResumeLink?: EntryFieldTypes.Symbol;
}

export type TypePortfolioSkeleton = EntrySkeletonType<
  TypePortfolioFields,
  "portfolio"
>;
export type TypePortfolio<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypePortfolioSkeleton, Modifiers, Locales>;
