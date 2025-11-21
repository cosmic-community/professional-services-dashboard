'use client'

import { useState } from 'react'
import { TeamMember } from '@/types'

interface TeamMembersListProps {
  initialTeamMembers: TeamMember[]
}

export default function TeamMembersList({ initialTeamMembers }: TeamMembersListProps) {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredMembers = teamMembers.filter(member =>
    member.metadata?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.metadata?.job_title?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Team Members</h1>
        <button className="btn btn-primary">
          Add Team Member
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search team members..."
          className="input max-w-md"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <div key={member.id} className="card text-center">
            {member.metadata?.photo && (
              <img
                src={`${member.metadata.photo.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                alt={member.metadata?.full_name || member.title}
                className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
              />
            )}
            <h3 className="text-xl font-semibold mb-1">
              {member.metadata?.full_name || member.title}
            </h3>
            <p className="text-primary-600 mb-3">{member.metadata?.job_title}</p>
            {member.metadata?.bio && (
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {member.metadata.bio}
              </p>
            )}
            {member.metadata?.email && (
              <p className="text-sm text-gray-500 mb-4">{member.metadata.email}</p>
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

      {filteredMembers.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No team members found</p>
        </div>
      )}
    </div>
  )
}