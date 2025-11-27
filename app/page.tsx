import Link from 'next/link'

export default function Page() {
  return (
    <div className="max-w-2xl mx-auto text-center space-y-8">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
        Midnight Auth Example
      </h1>
      <p className="text-lg leading-8 text-zinc-400">
        This is a public page visible to everyone. Connect your wallet to access the private dashboard.
      </p>
      <div className="flex items-center justify-center gap-x-6">
        <Link
          href="/login"
          className="rounded-md bg-indigo-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          Go to Login
        </Link>
        <Link href="/private" className="text-sm font-semibold leading-6 text-white">
          Try Private Page <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}