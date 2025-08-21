import { createClient } from "contentful";
import type { TypePortfolioSkeleton } from "@/contentful/types";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID!,
  accessToken: process.env.CONTENTFUL_DELIVERY_TOKEN!,
});

export async function fetchPortfolio() {
  return await client.getEntry<TypePortfolioSkeleton>(
    "3AqEk9xA8s55dX2nJlprsd",
    {
      include: 7,
    }
  );
}
