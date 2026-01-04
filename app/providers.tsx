'use client';

import { LazorkitProvider } from '@lazorkit/wallet';
import { ReactNode } from 'react';

// Define config outside component to ensure stable reference and prevent infinite re-renders
const PAYMASTER_CONFIG = {
  paymasterUrl: process.env.NEXT_PUBLIC_PAYMASTER_URL || "https://lazorkit-paymaster.onrender.com", 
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
