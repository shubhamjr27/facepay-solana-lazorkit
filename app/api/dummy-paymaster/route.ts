import { NextResponse } from 'next/server';

const REAL_PAYMASTER_URL = "https://lazorkit-paymaster.onrender.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log("Proxying request to Paymaster:", body);

    const response = await fetch(REAL_PAYMASTER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      console.error("Paymaster Error:", response.status, response.statusText);
      // Even if 503, return it so client knows.
      return NextResponse.json({ error: "Paymaster Upstream Error" }, { status: response.status });
    }

    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error("Proxy Error:", error);
    return NextResponse.json({ error: "Internal Proxy Error" }, { status: 500 });
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    }
  });
}
