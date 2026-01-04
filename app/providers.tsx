'use client';

import { useWalletStore, LazorkitProvider } from '@lazorkit/wallet';
import { ReactNode, useEffect, useRef, useMemo } from 'react';

const RPC_URL = process.env.NEXT_PUBLIC_RPC_URL || "https://api.devnet.solana.com";

export function Providers({ children }: { children: ReactNode }) {
  // Use stable config reference to prevent loop
  const paymasterConfig = useMemo(() => ({
     paymasterUrl: "/api/dummy-paymaster"
  }), []);

  return (
    <LazorkitProvider
      rpcUrl={RPC_URL}
      paymasterConfig={paymasterConfig}
    >
      {children}
    </LazorkitProvider>
  );
}