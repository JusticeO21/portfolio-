import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypeWorkExperienceCardFields {
  yearsOfExperience: EntryFieldTypes.Integer;
  description: EntryFieldTypes.Symbol;
  experiences: EntryFieldTypes.Array<
    EntryFieldTypes.EntryLink<EntrySkeletonType>
  >;
}

export type TypeWorkExperienceCardSkeleton = EntrySkeletonType<
  TypeWorkExperienceCardFields,
  "workExperienceCard"
>;
export type TypeWorkExperienceCard<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypeWorkExperienceCardSkeleton, Modifiers, Locales>;
