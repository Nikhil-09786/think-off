import { NextRequest, NextResponse } from "next/server";
import { getTeachers } from "@/lib/db";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const subject = searchParams.get("subject") || undefined;
  const query = searchParams.get("q") || undefined;

  const teachers = getTeachers({ subject, query });
  return NextResponse.json({ success: true, teachers });
}
