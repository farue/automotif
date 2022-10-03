import dayjs from 'dayjs/esm';
import { Member } from '../../members/members.model';

export interface TeamMembership {
  id: number;
  teamId: number;
  role?: TeamRole;
  start?: dayjs.Dayjs;
  end?: dayjs.Dayjs;
  member?: Member;
}

export enum TeamRole {
  LEAD = 'LEAD',
  DEPUTY = 'DEPUTY',
  MEMBER = 'MEMBER',
}
