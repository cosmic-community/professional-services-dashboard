'use client'

import { useState } from 'react'
import { CaseStudy, Service } from '@/types'

interface CaseStudiesListProps {
  initialCaseStudies: CaseStudy[]
  services: Service[]
}

export default function CaseStudiesList({ initialCaseStudies, services }: CaseStudiesListProps) {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(initialCaseStudies)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCaseStudies = caseStudies.filter(study =>
    study.metadata?.project_title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    study.metadata?.client_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    study.metadata?.industry?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Case Studies</h1>
        <button className="btn btn-primary">
          Add Case Study
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search case studies..."
          className="input max-w-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="space-y-6">
        {filteredCaseStudies.map((study) => (
          <div key={study.id} className="card">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {study.metadata?.featured_image && (
                <div className="lg:col-span-1">
                  <img
                    src={`${study.metadata.featured_image.imgix_url}?w=600&h=400&fit=crop&auto=format,compress`}
                    alt={study.metadata?.project_title || study.title}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
              )}
              <div className={study.metadata?.featured_image ? 'lg:col-span-2' : 'lg:col-span-3'}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-2xl font-semibold mb-1">
                      {study.metadata?.project_title || study.title}
                    </h3>
                    <p className="text-gray-600">
                      {study.metadata?.client_name}
                      {study.metadata?.industry && ` • ${study.metadata.industry}`}
                    </p>
                  </div>
                  {study.metadata?.related_service && (
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm">
                      {study.metadata.related_service.title}
                    </span>
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  {study.metadata?.challenge && (
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-1">Challenge</h4>
                      <div 
                        className="text-gray-600 text-sm line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: study.metadata.challenge }}
                      />
                    </div>
                  )}
                  {study.metadata?.solution && (
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-1">Solution</h4>
                      <div 
                        className="text-gray-600 text-sm line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: study.metadata.solution }}
                      />
                    </div>
                  )}
                  {study.metadata?.results && (
                    <div>
                      <h4 className="font-semibold text-sm text-gray-700 mb-1">Results</h4>
                      <div 
                        className="text-gray-600 text-sm line-clamp-2"
                        dangerouslySetInnerHTML={{ __html: study.metadata.results }}
                      />
                    </div>
                  )}
                </div>

                <div className="flex gap-2">
                  <button className="btn btn-secondary text-sm">
                    Edit
                  </button>
                  <button className="btn btn-danger text-sm">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCaseStudies.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No case studies found</p>
        </div>
      )}
    </div>
  )
}