'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MidnightConnectButton, useMidnightAuth } from '@uppzen/midnight-auth'

export function Navbar() {
  const pathname = usePathname()
  const { isConnected } = useMidnightAuth()
  
  const navs = [
    { name: 'Public Page', href: '/' },
    ...(!isConnected ? [{ name: 'Login', href: '/login' }] : []),
    { name: 'Private Dashboard', href: '/private' },
  ]

  return (
    <nav className="bg-zinc-900 border-b border-zinc-800 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-xl font-bold text-white">Midnight dApp</div>
        <div className="flex items-center gap-6">
          <div className="flex gap-6 items-center">
            {navs.map((nav) => (
              <Link 
                key={nav.href} 
                href={nav.href}
                className={`text-sm hover:text-white transition-colors ${
                  pathname === nav.href ? 'text-white font-semibold' : 'text-zinc-400'
                }`}
              >
                {nav.name}
              </Link>
            ))}
          </div>
          <MidnightConnectButton />
        </div>
      </div>
    </nav>
  )
}
