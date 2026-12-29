import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const res = await fetch(
      `${process.env.BACKEND_URL}/ai-assistant`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      }
    );

    const data = await res.json();

    return NextResponse.json(data, {
      status: res.status,
    });

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "AI Assistant server error",
      },
      { status: 500 }
    );
  }
}