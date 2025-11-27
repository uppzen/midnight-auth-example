export function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-zinc-800 py-8 mt-auto">
      <div className="container mx-auto px-4 text-center text-zinc-500 text-sm">
        <p>Built with @uppzen/midnight-auth</p>
        <p className="mt-2">Midnight Example Application &copy; {new Date().getFullYear()}</p>
      </div>
    </footer>
  )
}
