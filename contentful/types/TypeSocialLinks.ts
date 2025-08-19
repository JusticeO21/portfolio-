import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypeSocialLinksFields {
  url: EntryFieldTypes.Symbol;
  platform: EntryFieldTypes.Symbol;
}

export type TypeSocialLinksSkeleton = EntrySkeletonType<
  TypeSocialLinksFields,
  "socialLinks"
>;
export type TypeSocialLinks<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypeSocialLinksSkeleton, Modifiers, Locales>;
