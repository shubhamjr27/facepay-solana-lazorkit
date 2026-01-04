import { NextResponse } from 'next/server';

export async function POST() {
  // The SDK likely sends a JSON-RPC request or a simple GET/POST.
  // We return a valid-looking JSON-RPC response with a random Public Key.
  // This satisfies the SDK's "getPayer" check.
  
  return NextResponse.json({
    jsonrpc: "2.0",
    result: "11111111111111111111111111111111", // System Program ID (always valid)
    id: 1
  }, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    }
  });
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
