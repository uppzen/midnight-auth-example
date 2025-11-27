'use client'

import { ProtectedRoute, useMidnightAuth } from '@uppzen/midnight-auth'

export default function PrivatePage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const { walletState } = useMidnightAuth()

  return (
    <div className="space-y-8">
      <div className="border-b border-zinc-800 pb-4">
        <h1 className="text-3xl font-bold text-white">Private Dashboard</h1>
        <p className="text-zinc-400 mt-2">
          Welcome back! This page is only accessible to authenticated users.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
          <h3 className="text-lg font-medium text-white mb-4">Wallet Status</h3>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-zinc-500">Status</dt>
              <dd className="text-green-400 font-medium">Connected</dd>
            </div>
            <div>
              <dt className="text-sm text-zinc-500">Provider</dt>
              <dd className="text-white">{walletState?.providerName || 'Unknown'}</dd>
            </div>
          </dl>
        </div>

        <div className="bg-zinc-900 p-6 rounded-lg border border-zinc-800">
          <h3 className="text-lg font-medium text-white mb-4">Account Info</h3>
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-zinc-500">Address</dt>
              <dd className="text-white font-mono text-xs break-all">
                {walletState?.address || 'No address'}
              </dd>
            </div>
             <div>
              <dt className="text-sm text-zinc-500">Balance</dt>
              <dd className="text-white">
                 {walletState?.balance ? walletState.balance : '0.00'}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  )
}
