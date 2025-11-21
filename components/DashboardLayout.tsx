import Link from 'next/link'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white fixed h-full">
        <div className="p-6">
          <h1 className="text-2xl font-bold mb-8">Dashboard</h1>
          <nav className="space-y-2">
            <Link 
              href="/"
              className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Overview
            </Link>
            <Link 
              href="/services"
              className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Services
            </Link>
            <Link 
              href="/team"
              className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Team Members
            </Link>
            <Link 
              href="/testimonials"
              className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Testimonials
            </Link>
            <Link 
              href="/case-studies"
              className="block px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
            >
              Case Studies
            </Link>
          </nav>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}