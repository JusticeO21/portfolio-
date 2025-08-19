import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypeProjectCardFields {
  projectImage: EntryFieldTypes.AssetLink;
  projectName?: EntryFieldTypes.Symbol;
  projectLink?: EntryFieldTypes.Symbol;
  projectStack?: EntryFieldTypes.Object;
  projectCompany?: EntryFieldTypes.Symbol;
}

export type TypeProjectCardSkeleton = EntrySkeletonType<
  TypeProjectCardFields,
  "projectCard"
>;
export type TypeProjectCard<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypeProjectCardSkeleton, Modifiers, Locales>;
