import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Extract the name query parameter from the frontend request
  const { searchParams } = new URL(request.url);
  const name = searchParams.get("name") || "";

  // Get the backend URL from the environment file we just created
  const backendUrl = process.env.BACKEND_URL || "http://127.0.0.1:3000";

  try {
    // Forward the request to your Go backend
    const res = await fetch(`${backendUrl}/greet?name=${name}`);
    const data = await res.json();

    // Return the Go backend's response back to the Next.js client
    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch from backend" },
      { status: 500 },
    );
  }
}
