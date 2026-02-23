import { Link, Outlet } from 'react-router-dom'
import { Flame } from 'lucide-react'

export default function Layout() {
  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <Flame className="h-6 w-6 text-red-600" />
            <span className="hidden font-bold sm:inline-block">FE: Sacred Stones Hub</span>
            <span className="font-bold sm:hidden">FE: SS Hub</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              to="/"
              className="transition-colors hover:text-foreground/80 text-foreground/60 hover:text-foreground"
            >
              角色列表
            </Link>
            {/* Add more links here if needed */}
          </nav>
        </div>
      </header>
      <main className="container py-6">
        <Outlet />
      </main>
    </div>
  )
}
