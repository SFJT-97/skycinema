import { getPromos } from "@/lib/sheets";
import { NextResponse } from "next/server";

export const revalidate = 60;

export async function GET() {
  const data = await getPromos();
  return NextResponse.json(data);
}
