import dayjs from 'dayjs/esm';
import { ISecurityPolicy } from './security-policy.model';
import { ITenant } from './tenant.model';

export interface ITeam {
  id?: number;
  name?: string;
  email?: string | null;
  teamMemberships?: ITeamMembership[] | null;
}

export class Team implements ITeam {
  constructor(public id?: number, public name?: string, public email?: string | null, public teamMemberships?: ITeamMembership[] | null) {}
}

export interface ITeamMembership {
  id?: number;
  role?: TeamRole | null;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  securityPolicies?: ISecurityPolicy[] | null;
  tenant?: ITenant | null;
  team?: ITeam;
}

export class TeamMembership implements ITeamMembership {
  constructor(
    public id?: number,
    public role?: TeamRole | null,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public securityPolicies?: ISecurityPolicy[] | null,
    public tenant?: ITenant | null,
    public team?: ITeam
  ) {}
}

export enum TeamRole {
  SPOKESPERSON = 'SPOKESPERSON',
  DEPUTY = 'DEPUTY',
  MEMBER = 'MEMBER',
}
