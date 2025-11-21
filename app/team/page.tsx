import DashboardLayout from '@/components/DashboardLayout'
import TeamMembersList from '@/components/TeamMembersList'
import { getTeamMembers } from '@/lib/cosmic'

export default async function TeamPage() {
  const teamMembers = await getTeamMembers()

  return (
    <DashboardLayout>
      <TeamMembersList initialTeamMembers={teamMembers} />
    </DashboardLayout>
  )
}