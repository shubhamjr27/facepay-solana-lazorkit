'use client';

import { LazorkitProvider } from '@lazorkit/wallet';
import { ReactNode } from 'react';

// Define config outside component to ensure stable reference
// Use a local dummy URL to prevent the SDK from hitting the broken external Paymaster.
// We are using 'feeMode: user', so this URL will never actually be used for signing.
const PAYMASTER_CONFIG = {
  paymasterUrl: "https://facepay-solana-lazorkit.vercel.app/api/dummy-paymaster", 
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
