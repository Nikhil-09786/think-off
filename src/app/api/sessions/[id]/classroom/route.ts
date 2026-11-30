import { NextRequest, NextResponse } from "next/server";
import { 
  getClassroomDoubts, 
  submitClassroomDoubt, 
  resolveClassroomDoubt, 
  getClassroomMessages, 
  sendClassroomMessage 
} from "@/lib/db";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const doubts = getClassroomDoubts(params.id);
  const messages = getClassroomMessages(params.id);

  return NextResponse.json({ success: true, doubts, messages });
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { action } = body;

    if (action === "submit_doubt") {
      const doubt = submitClassroomDoubt(params.id, body.doubt);
      return NextResponse.json({ success: true, doubt });
    } else if (action === "resolve_doubt") {
      resolveClassroomDoubt(params.id, body.doubtId, body.answer);
      return NextResponse.json({ success: true });
    } else if (action === "send_message") {
      const message = sendClassroomMessage(params.id, body.message);
      return NextResponse.json({ success: true, message });
    }

    return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
