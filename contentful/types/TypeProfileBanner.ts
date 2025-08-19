import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypeProfileBannerFields {
  name: EntryFieldTypes.Symbol;
  title: EntryFieldTypes.Symbol;
}

export type TypeProfileBannerSkeleton = EntrySkeletonType<
  TypeProfileBannerFields,
  "profileBanner"
>;
export type TypeProfileBanner<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypeProfileBannerSkeleton, Modifiers, Locales>;
