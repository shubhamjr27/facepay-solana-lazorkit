'use client';

import { LazorkitProvider } from '@lazorkit/wallet';
import { ReactNode } from 'react';

// Define config outside component to ensure stable reference
// Use our local API route that returns a mock success response.
const PAYMASTER_CONFIG = {
  paymasterUrl: "/api/dummy-paymaster", 
};

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazorkitProvider
      rpcUrl={process.env.NEXT_PUBLIC_RPC_URL || "https://api.devnet.solana.com"}
      paymasterConfig={PAYMASTER_CONFIG}
    >
      {children}
    </LazorkitProvider>
  );
}
