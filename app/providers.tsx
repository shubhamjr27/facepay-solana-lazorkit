'use client';

import { LazorkitProvider } from '@lazorkit/wallet';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  // We are removing paymasterConfig to force the SDK to use 'user' mode purely
  // and avoid pinging the potentially offline Paymaster URL.
  return (
    <LazorkitProvider
      rpcUrl={process.env.NEXT_PUBLIC_RPC_URL || "https://api.devnet.solana.com"}
    >
      {children}
    </LazorkitProvider>
  );
}
