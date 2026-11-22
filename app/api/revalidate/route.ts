import { timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const SECRET_HEADER = "x-revalidate-secret";

const isAuthorized = (received: string | null): boolean => {
  const expected = process.env.CONTENTFUL_REVALIDATE_SECRET;
  if (!expected || !received) return false;

  const receivedBuffer = Buffer.from(received);
  const expectedBuffer = Buffer.from(expected);

  return (
    receivedBuffer.length === expectedBuffer.length &&
    timingSafeEqual(receivedBuffer, expectedBuffer)
  );
};

export async function POST(request: NextRequest) {
  if (!isAuthorized(request.headers.get(SECRET_HEADER))) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  revalidatePath("/");

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
