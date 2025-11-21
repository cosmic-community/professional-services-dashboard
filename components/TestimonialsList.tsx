'use client'

import { useState } from 'react'
import { Testimonial } from '@/types'

interface TestimonialsListProps {
  initialTestimonials: Testimonial[]
}

export default function TestimonialsList({ initialTestimonials }: TestimonialsListProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTestimonials = testimonials.filter(testimonial =>
    testimonial.metadata?.client_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    testimonial.metadata?.company?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const renderStars = (rating?: { key: string }) => {
    if (!rating) return null
    const stars = parseInt(rating.key)
    return (
      <div className="flex text-yellow-400 mb-3">
        {Array.from({ length: 5 }, (_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < stars ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Testimonials</h1>
        <button className="btn btn-primary">
          Add Testimonial
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search testimonials..."
          className="input max-w-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTestimonials.map((testimonial) => (
          <div key={testimonial.id} className="card">
            <div className="flex items-start gap-4 mb-4">
              {testimonial.metadata?.client_photo && (
                <img
                  src={`${testimonial.metadata.client_photo.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                  alt={testimonial.metadata?.client_name}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
              )}
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{testimonial.metadata?.client_name}</h3>
                <p className="text-gray-600 text-sm">{testimonial.metadata?.position}</p>
                <p className="text-primary-600 text-sm">{testimonial.metadata?.company}</p>
              </div>
            </div>
            {renderStars(testimonial.metadata?.rating)}
            <p className="text-gray-700 mb-4 italic">"{testimonial.metadata?.testimonial_text}"</p>
            <div className="flex gap-2">
              <button className="btn btn-secondary flex-1 text-sm">
                Edit
              </button>
              <button className="btn btn-danger flex-1 text-sm">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTestimonials.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No testimonials found</p>
        </div>
      )}
    </div>
  )
}