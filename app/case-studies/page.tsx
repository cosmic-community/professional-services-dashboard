import DashboardLayout from '@/components/DashboardLayout'
import CaseStudiesList from '@/components/CaseStudiesList'
import { getCaseStudies, getServices } from '@/lib/cosmic'

export default async function CaseStudiesPage() {
  const [caseStudies, services] = await Promise.all([
    getCaseStudies(),
    getServices(),
  ])

  return (
    <DashboardLayout>
      <CaseStudiesList initialCaseStudies={caseStudies} services={services} />
    </DashboardLayout>
  )
}