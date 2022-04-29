import dayjs from 'dayjs/esm';

export interface IBroadcastMessage {
  id?: number;
  type?: BroadcastMessageType;
  start?: dayjs.Dayjs | null;
  end?: dayjs.Dayjs | null;
  usersOnly?: boolean | null;
  dismissible?: boolean | null;
  messageTexts?: IBroadcastMessageText[] | null;
}

export class BroadcastMessage implements IBroadcastMessage {
  constructor(
    public id?: number,
    public type?: BroadcastMessageType,
    public start?: dayjs.Dayjs | null,
    public end?: dayjs.Dayjs | null,
    public usersOnly?: boolean | null,
    public dismissible?: boolean | null,
    public messageTexts?: IBroadcastMessageText[] | null
  ) {
    this.usersOnly = this.usersOnly ?? false;
    this.dismissible = this.dismissible ?? false;
  }
}

export interface IBroadcastMessageText {
  id?: number;
  langKey?: string;
  text?: string;
  message?: IBroadcastMessage;
}

export class BroadcastMessageText implements IBroadcastMessageText {
  constructor(public id?: number, public langKey?: string, public text?: string, public message?: IBroadcastMessage) {}
}

export enum BroadcastMessageType {
  PRIMARY = 'PRIMARY',
  SECONDARY = 'SECONDARY',
  SUCCESS = 'SUCCESS',
  DANGER = 'DANGER',
  WARNING = 'WARNING',
  INFO = 'INFO',
  LIGHT = 'LIGHT',
  DARK = 'DARK',
}
