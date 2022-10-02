import dayjs from 'dayjs/esm';

export interface Team {
  id: number;
  name: string;
  email: string;
  teamMembersCount: number;
}

export interface TeamMember {
  role?: TeamRole;
  start?: dayjs.Dayjs;
  end?: dayjs.Dayjs;
  firstName: string;
  lastName: string;
  tenantId: number;
  teamId: number;
}

export enum TeamRole {
  LEAD = 'LEAD',
  DEPUTY = 'DEPUTY',
  MEMBER = 'MEMBER',
}
