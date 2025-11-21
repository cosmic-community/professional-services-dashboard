import Link from 'next/link'

interface DashboardOverviewProps {
  servicesCount: number
  teamMembersCount: number
  testimonialsCount: number
  caseStudiesCount: number
}

export default function DashboardOverview({
  servicesCount,
  teamMembersCount,
  testimonialsCount,
  caseStudiesCount,
}: DashboardOverviewProps) {
  const stats = [
    { label: 'Services', count: servicesCount, href: '/services', color: 'bg-blue-500' },
    { label: 'Team Members', count: teamMembersCount, href: '/team', color: 'bg-green-500' },
    { label: 'Testimonials', count: testimonialsCount, href: '/testimonials', color: 'bg-purple-500' },
    { label: 'Case Studies', count: caseStudiesCount, href: '/case-studies', color: 'bg-orange-500' },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.label} href={stat.href}>
            <div className="card hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.count}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${stat.color} opacity-20`} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="space-y-3">
          <Link href="/services" className="block text-primary-600 hover:text-primary-700">
            Manage Services →
          </Link>
          <Link href="/team" className="block text-primary-600 hover:text-primary-700">
            Manage Team Members →
          </Link>
          <Link href="/testimonials" className="block text-primary-600 hover:text-primary-700">
            Manage Testimonials →
          </Link>
          <Link href="/case-studies" className="block text-primary-600 hover:text-primary-700">
            Manage Case Studies →
          </Link>
        </div>
      </div>
    </div>
  )
}