import { Member } from '../members/members.model';

export interface Timesheet {
  id: number;
  enabled: boolean;
  member: Member;
}

export interface Compensation {
  timesheet: Timesheet;
  workedTime: number;
  monetaryBenefit: string;
  rate: string;
  unboundedCompensation: string;
  effectiveCompensation: string;
  compensation: string;
}
