import type {
  ChainModifiers,
  Entry,
  EntryFieldTypes,
  EntrySkeletonType,
  LocaleCode,
} from "contentful";

export interface TypeProfileFields {
  name: EntryFieldTypes.Symbol;
  profileImage: EntryFieldTypes.AssetLink;
  shortIntro: EntryFieldTypes.Text;
  role: EntryFieldTypes.Symbol;
}

export type TypeProfileSkeleton = EntrySkeletonType<
  TypeProfileFields,
  "profile"
>;
export type TypeProfile<
  Modifiers extends ChainModifiers,
  Locales extends LocaleCode = LocaleCode,
> = Entry<TypeProfileSkeleton, Modifiers, Locales>;
