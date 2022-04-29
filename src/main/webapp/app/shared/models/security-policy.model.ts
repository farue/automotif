import { ITeamMembership } from './team.model';
import { ITenant } from './tenant.model';

export interface ISecurityPolicy {
  id?: number;
  protectionUnit?: ProtectionUnits;
  access?: Access;
  teamMember?: ITeamMembership | null;
  tenant?: ITenant | null;
}

export class SecurityPolicy implements ISecurityPolicy {
  constructor(
    public id?: number,
    public protectionUnit?: ProtectionUnits,
    public access?: Access,
    public teamMember?: ITeamMembership | null,
    public tenant?: ITenant | null
  ) {}
}

export enum ProtectionUnits {
  BANK_TRANSACTIONS = 'BANK_TRANSACTIONS',
  TENANT_MANAGEMENT = 'TENANT_MANAGEMENT',
  INTERNET_ACCESS_MANAGEMENT = 'INTERNET_ACCESS_MANAGEMENT',
  TOOLS_MANAGEMENT = 'TOOLS_MANAGEMENT',
  WASHING_SYSTEM_MANAGEMENT = 'WASHING_SYSTEM_MANAGEMENT',
}

export enum Access {
  READ_ALLOW = 'READ_ALLOW',
  READ_WRITE_ALLOW = 'READ_WRITE_ALLOW',
  WRITE_DENY = 'WRITE_DENY',
  READ_WRITE_DENY = 'READ_WRITE_DENY',
}
