import { Timesheet } from '../../services/timesheet/timesheet.model';

export interface Compensation {
  timesheet: Timesheet;
  workedTime: number;
  monetaryBenefit: string;
  rate: string;
  unboundedCompensation: string;
  effectiveCompensation: string;
  compensation: string;
}
