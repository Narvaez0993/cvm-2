import type { TeamMember } from './TeamMember';

export type TeamGroupLayout = 'founders' | 'specialists' | 'staff';

export interface TeamGroup {
  readonly id: TeamGroupLayout;
  readonly label: string;
  readonly layout: TeamGroupLayout;
  readonly members: readonly TeamMember[];
}
