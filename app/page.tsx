'use client';

import { useState, useCallback } from 'react';
import { useWallet } from '@lazorkit/wallet';
import { SystemProgram, PublicKey, LAMPORTS_PER_SOL } from '@solana/web3.js';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Check, Loader2, ScanFace } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

// Merchant Wallet from Env or Fallback
const MERCHANT_WALLET_ADDRESS = process.env.NEXT_PUBLIC_MERCHANT_WALLET || "HFYpYTvLd7mX3MjTmnvR72fSwEQi4i2hd6gyUmyxMh4m";

export default function Home() {
  const { connect, signAndSendTransaction, isConnecting, isSigning } = useWallet();
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [txSignature, setTxSignature] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const PRICE_SOL = 0.05;

  const handlePayment = useCallback(async () => {
    try {
      setStatus('processing');
      setErrorMsg('');

      // Instantiate PublicKey here to avoid build-time errors
      let merchantPubkey: PublicKey;
      try {
        merchantPubkey = new PublicKey(MERCHANT_WALLET_ADDRESS);
      } catch (e) {
        throw new Error("Invalid Merchant Wallet configuration");
      }

      // 1. Trigger FaceID Login / Connect
      console.log("Connecting...");
      const walletInfo = await connect({ feeMode: 'paymaster' });
      console.log("Connected:", walletInfo);

      // 2. Build Instructions
      const transferIx = SystemProgram.transfer({
        fromPubkey: new PublicKey(walletInfo.smartWallet),
        toPubkey: merchantPubkey,
        lamports: PRICE_SOL * LAMPORTS_PER_SOL,
      });

      // 3. Send Transaction
      console.log("Sending transaction...");
      const signature = await signAndSendTransaction({
        instructions: [transferIx],
        transactionOptions: {
            clusterSimulation: 'devnet',
        }
      });

      console.log("Success! Sig:", signature);
      setTxSignature(signature);
      setStatus('success');

    } catch (error: unknown) {
      console.error("Payment Failed", error);
      setStatus('error');
      // Friendly error message for user cancellations
      const message = error instanceof Error ? error.message : "Transaction failed";
      
      if (message.includes("User cancelled") || (error instanceof Error && error.name === 'NotAllowedError')) {
         setErrorMsg("Login cancelled. Please try again.");
      } else {
         setErrorMsg(message || "Transaction failed. Please try again.");
      }
    }
  }, [connect, signAndSendTransaction]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white p-4 font-sans">
      
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 mb-4 shadow-lg">
            <Coffee className="w-8 h-8 text-amber-500" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Brew & Co.</h1>
          <p className="text-zinc-400">Premium Coffee Roasters</p>
        </div>

        {/* POS Card */}
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden" aria-live="polite">
          
          <AnimatePresence mode="wait">
            {status === 'success' ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-8 text-center"
              >
                <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                  <Check className="w-10 h-10 text-white stroke-[3]" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Payment Successful!</h2>
                <p className="text-zinc-400 mb-6">Your coffee is being prepared.</p>
                <a 
                  href={`https://explorer.solana.com/tx/${txSignature}?cluster=devnet`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-blue-400 hover:text-blue-300 underline"
                >
                  View Receipt
                </a>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-8 px-6 py-2 rounded-full bg-zinc-800 hover:bg-zinc-700 transition-colors text-sm font-medium"
                >
                  New Order
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="checkout"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Order Summary */}
                <div className="flex justify-between items-center mb-8 pb-8 border-b border-zinc-800/50">
                  <div>
                    <h3 className="text-lg font-medium">Latte Macchiato</h3>
                    <p className="text-sm text-zinc-500">Large • Oat Milk</p>
                  </div>
                  <div className="text-xl font-semibold">{PRICE_SOL} SOL</div>
                </div>

                {/* Total */}
                <div className="flex justify-between items-end mb-8">
                  <span className="text-zinc-400">Total</span>
                  <span className="text-4xl font-bold tracking-tight">{PRICE_SOL} SOL</span>
                </div>

                {/* Error Message */}
                {errorMsg && (
                    <div className="mb-4 p-3 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-sm text-center" role="alert">
                        {errorMsg}
                    </div>
                )}

                {/* Pay Button */}
                <button
                  onClick={handlePayment}
                  disabled={status === 'processing' || isConnecting || isSigning}
                  aria-label={status === 'processing' ? "Processing payment" : "Pay with FaceID"}
                  className={cn(
                    "w-full py-4 px-6 rounded-xl font-bold text-lg transition-all duration-200 flex items-center justify-center gap-3 shadow-lg",
                    status === 'processing' || isConnecting || isSigning
                      ? "bg-zinc-800 cursor-not-allowed text-zinc-500"
                      : "bg-white text-black hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98] shadow-white/10"
                  )}
                >
                  {status === 'processing' || isConnecting || isSigning ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <ScanFace className="w-6 h-6" />
                      Pay with FaceID
                    </>
                  )}
                </button>
                
                <p className="mt-4 text-xs text-center text-zinc-600 flex items-center justify-center gap-1">
                  Powered by <span className="font-semibold text-zinc-500">Lazorkit</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
