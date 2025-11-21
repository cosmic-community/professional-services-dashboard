'use client'

import { useState } from 'react'
import { Service } from '@/types'

interface ServicesListProps {
  initialServices: Service[]
}

export default function ServicesList({ initialServices }: ServicesListProps) {
  const [services, setServices] = useState<Service[]>(initialServices)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    service.metadata?.service_name?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Services</h1>
        <button className="btn btn-primary">
          Add Service
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search services..."
          className="input max-w-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredServices.map((service) => (
          <div key={service.id} className="card">
            {service.metadata?.icon_image && (
              <img
                src={`${service.metadata.icon_image.imgix_url}?w=400&h=200&fit=crop&auto=format,compress`}
                alt={service.title}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />
            )}
            <h3 className="text-xl font-semibold mb-2">{service.metadata?.service_name || service.title}</h3>
            {service.metadata?.description && (
              <div 
                className="text-gray-600 text-sm mb-4 line-clamp-3"
                dangerouslySetInnerHTML={{ __html: service.metadata.description }}
              />
            )}
            {service.metadata?.starting_price && (
              <p className="text-primary-600 font-semibold mb-4">
                From {service.metadata.starting_price}
              </p>
            )}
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

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No services found</p>
        </div>
      )}
    </div>
  )
}