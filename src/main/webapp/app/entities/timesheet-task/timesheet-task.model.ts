import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';

export interface ITimesheetTask {
  id?: number;
  name?: string;
  enabled?: boolean;
  constant?: number;
  constantEditable?: boolean;
  factor?: number;
  factorEditable?: boolean;
  defaultTimespan?: number | null;
  projects?: ITimesheetProject[] | null;
}

export class TimesheetTask implements ITimesheetTask {
  constructor(
    public id?: number,
    public name?: string,
    public enabled?: boolean,
    public constant?: number,
    public constantEditable?: boolean,
    public factor?: number,
    public factorEditable?: boolean,
    public defaultTimespan?: number | null,
    public projects?: ITimesheetProject[] | null
  ) {
    this.enabled = this.enabled ?? false;
    this.constantEditable = this.constantEditable ?? false;
    this.factorEditable = this.factorEditable ?? false;
  }
}

export function getTimesheetTaskIdentifier(timesheetTask: ITimesheetTask): number | undefined {
  return timesheetTask.id;
}
