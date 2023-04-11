import dayjs from 'dayjs/esm';
import { ITenant } from '../../shared/models/tenant.model';
import { Member } from '../../admin/members/members.model';

export interface ITimesheet {
  id?: number;
  enabled?: boolean;
  member?: ITenant;
}

export interface Timesheet {
  id: number;
  enabled: boolean;
  member: Member;
  time: number;
}

export interface ITimesheetProject {
  id?: number;
  name?: string;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  owner?: ITenant;
  tasks?: ITimesheetTask[] | null;
}

export class TimesheetProject implements ITimesheetProject {
  constructor(
    public id?: number,
    public name?: string,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public owner?: ITenant,
    public tasks?: ITimesheetTask[] | null
  ) {}
}

export interface ITimesheetProjectMember {
  id?: number;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  project?: ITimesheetProject;
  timesheet?: ITimesheet;
}

export class TimesheetProjectMember implements ITimesheetProjectMember {
  constructor(
    public id?: number,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public project?: ITimesheetProject,
    public timesheet?: ITimesheet
  ) {}
}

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

export interface ITimesheetTime {
  id?: number;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  effectiveTime?: number;
  pause?: number;
  description?: string;
  editedFactor?: number | null;
  editedConstant?: number | null;
  timesheet?: ITimesheet;
  project?: ITimesheetProject;
  task?: ITimesheetTask;
  editable?: boolean;
  removable?: boolean;
}

export class TimesheetTime implements ITimesheetTime {
  constructor(
    public id?: number,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public effectiveTime?: number,
    public pause?: number,
    public description?: string,
    public editedFactor?: number | null,
    public editedConstant?: number | null,
    public timesheet?: ITimesheet,
    public project?: ITimesheetProject,
    public task?: ITimesheetTask,
    public editable?: boolean,
    public removable?: boolean
  ) {}
}

export interface CreateTimesheetTimeDTO {
  start: dayjs.Dayjs | null;
  end: dayjs.Dayjs | null;
  pause: number;
  description: string;
  editedFactor?: number | null;
  editedConstant?: number | null;
  projectId?: number;
  taskId?: number;
  stopTimer?: boolean;
}

export interface ITimesheetTimer {
  id?: number;
  start?: dayjs.Dayjs;
  pauseStart?: dayjs.Dayjs | null;
  pause?: number | null;
  timesheet?: ITimesheet;
}

export class TimesheetTimer implements ITimesheetTimer {
  constructor(
    public id?: number,
    public start?: dayjs.Dayjs,
    public pauseStart?: dayjs.Dayjs | null,
    public pause?: number | null,
    public timesheet?: ITimesheet
  ) {}
}
