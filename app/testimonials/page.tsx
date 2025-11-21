import DashboardLayout from '@/components/DashboardLayout'
import TestimonialsList from '@/components/TestimonialsList'
import { getTestimonials } from '@/lib/cosmic'

export default async function TestimonialsPage() {
  const testimonials = await getTestimonials()

  return (
    <DashboardLayout>
      <TestimonialsList initialTestimonials={testimonials} />
    </DashboardLayout>
  )
}