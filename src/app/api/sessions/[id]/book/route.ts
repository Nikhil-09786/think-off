import { NextRequest, NextResponse } from "next/server";
import { joinSession, db } from "@/lib/db";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const result = joinSession(params.id, db.currentUser);
    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 });
    }

    return NextResponse.json({ 
      success: true, 
      session: result.session, 
      message: `Enrolled successfully! Cost: ₹${result.session?.pricePerStudent}.` 
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
