import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypeExperienceFields {
  role: EntryFieldTypes.Symbol;
  company: EntryFieldTypes.Symbol;
  date: EntryFieldTypes.Symbol;
  oudated?: EntryFieldTypes.Boolean;
}

export type TypeExperienceSkeleton = EntrySkeletonType<
  TypeExperienceFields,
  "experience"
>;
export type TypeExperience<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypeExperienceSkeleton, Modifiers, Locales>;
