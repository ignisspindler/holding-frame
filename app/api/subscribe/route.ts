import { NextRequest, NextResponse } from "next/server";
import { addSubscriber } from "@/lib/redis";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();
    
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    
    const subscriber = await addSubscriber(email);
    
    if (!subscriber) {
      return NextResponse.json({ error: "Already subscribed" }, { status: 409 });
    }
    
    return NextResponse.json({ success: true, message: "Welcome to Holding Frame." });
  } catch {
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 });
  }
}