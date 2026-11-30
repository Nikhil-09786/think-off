import { NextRequest, NextResponse } from "next/server";
import { analyzeSyllabus } from "@/lib/syllabus-ai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = await analyzeSyllabus(body);
    return NextResponse.json({ success: true, result });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
