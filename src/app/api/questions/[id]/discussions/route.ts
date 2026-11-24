import { NextRequest, NextResponse } from "next/server";
import { getDiscussions, addDiscussionComment } from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const discussions = getDiscussions(params.id);
  return NextResponse.json({ success: true, discussions });
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const comment = addDiscussionComment(params.id, body);
    return NextResponse.json({ success: true, comment });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 400 });
  }
}
