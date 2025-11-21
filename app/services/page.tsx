import DashboardLayout from '@/components/DashboardLayout'
import ServicesList from '@/components/ServicesList'
import { getServices } from '@/lib/cosmic'

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <DashboardLayout>
      <ServicesList initialServices={services} />
    </DashboardLayout>
  )
}