import { NextRequest, NextResponse } from "next/server";
import { db, updateCurrentUser } from "@/lib/db";

export async function GET() {
  return NextResponse.json({ success: true, user: db.currentUser });
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const updated = updateCurrentUser(body);
    return NextResponse.json({ success: true, user: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
