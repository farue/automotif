import dayjs from 'dayjs/esm';
import { ITenant } from '../../shared/models/tenant.model';

export enum LaundryMachineType {
  WASHING_MACHINE = 'WASHING_MACHINE',
  DRYER = 'DRYER',
}

export interface ILaundryMachine {
  id: number;
  name: string;
  type: LaundryMachineType;
  enabled: boolean;
  positionX: number;
  positionY: number;
  inUseUntil?: dayjs.Dayjs;
}

export class LaundryMachine implements ILaundryMachine {
  constructor(
    public id: number,
    public name: string,
    public type: LaundryMachineType,
    public enabled: boolean,
    public positionX: number,
    public positionY: number,
    public inUseUntil?: dayjs.Dayjs
  ) {}
}

export interface ILaundryProgram {
  id: number;
  name: string;
  subprogram?: string | null;
  spin?: number | null;
  preWash?: boolean | null;
  protect?: boolean | null;
  time: number;
}

export class LaundryProgram implements ILaundryProgram {
  constructor(
    public id: number,
    public name: string,
    public time: number,
    public subprogram?: string | null,
    public spin?: number | null,
    public preWash?: boolean | null,
    public protect?: boolean | null
  ) {
    this.preWash = this.preWash ?? false;
    this.protect = this.protect ?? false;
  }
}

export enum WashHistoryStatus {
  OPEN = 'OPEN',
  EXPIRED = 'EXPIRED',
  COMPLETED = 'COMPLETED',
  CANCELLED_BY_USER = 'CANCELLED_BY_USER',
  CANCELLED_BY_SYSTEM = 'CANCELLED_BY_SYSTEM',
}

export interface IWashHistory {
  id?: number;
  usingDate?: dayjs.Dayjs | null;
  reservationDate?: dayjs.Dayjs | null;
  lastModifiedDate?: dayjs.Dayjs | null;
  status?: WashHistoryStatus | null;
  reservationTenant?: ITenant | null;
  usingTenant?: ITenant | null;
  machine?: ILaundryMachine | null;
  program?: ILaundryProgram | null;
}

export class WashHistory implements IWashHistory {
  constructor(
    public id?: number,
    public usingDate?: dayjs.Dayjs | null,
    public reservationDate?: dayjs.Dayjs | null,
    public lastModifiedDate?: dayjs.Dayjs | null,
    public status?: WashHistoryStatus | null,
    public reservationTenant?: ITenant | null,
    public usingTenant?: ITenant | null,
    public machine?: ILaundryMachine | null,
    public program?: ILaundryProgram | null
  ) {}
}
