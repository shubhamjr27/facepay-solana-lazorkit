'use client';

import { LazorkitProvider } from '@lazorkit/wallet';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  const paymasterConfig = {
    paymasterUrl: process.env.NEXT_PUBLIC_PAYMASTER_URL || "https://lazorkit-paymaster.onrender.com", 
  };

  return (
    <LazorkitProvider
      rpcUrl={process.env.NEXT_PUBLIC_RPC_URL || "https://api.devnet.solana.com"}
      paymasterConfig={paymasterConfig}
    >
      {children}
    </LazorkitProvider>
  );
}
