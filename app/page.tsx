import DashboardLayout from '@/components/DashboardLayout'
import DashboardOverview from '@/components/DashboardOverview'
import { getServices, getTeamMembers, getTestimonials, getCaseStudies } from '@/lib/cosmic'

export default async function DashboardPage() {
  const [services, teamMembers, testimonials, caseStudies] = await Promise.all([
    getServices(),
    getTeamMembers(),
    getTestimonials(),
    getCaseStudies(),
  ])

  return (
    <DashboardLayout>
      <DashboardOverview
        servicesCount={services.length}
        teamMembersCount={teamMembers.length}
        testimonialsCount={testimonials.length}
        caseStudiesCount={caseStudies.length}
      />
    </DashboardLayout>
  )
}