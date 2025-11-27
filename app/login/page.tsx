'use client'

import { MidnightConnectButton, useMidnightAuth } from '@uppzen/midnight-auth'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const { isConnected } = useMidnightAuth()
  const router = useRouter()

  // Redirect to private page if already connected
  useEffect(() => {
    if (isConnected) {
      router.push('/private')
    }
  }, [isConnected, router])

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8">
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-bold text-white">Connect Your Wallet</h2>
        <p className="text-zinc-400 max-w-md">
          Connect your Midnight wallet to authenticate and access the private dashboard.
        </p>
      </div>
      
      <div className="p-8 bg-zinc-900 rounded-xl border border-zinc-800 shadow-lg">
        <MidnightConnectButton />
      </div>
    </div>
  )
}
