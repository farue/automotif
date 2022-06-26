import { IApartment } from '../../shared/models/apartment.model';
import dayjs from 'dayjs/esm';

export interface IInternetAccess {
  id?: number;
  ip1?: string;
  ip2?: string;
  switchInterface?: string;
  port?: number;
  networkSwitch?: INetworkSwitch | null;
  apartment?: IApartment | null;
}

export class InternetAccess implements IInternetAccess {
  constructor(
    public id?: number,
    public ip1?: string,
    public ip2?: string,
    public switchInterface?: string,
    public port?: number,
    public networkSwitch?: INetworkSwitch | null,
    public apartment?: IApartment | null
  ) {}
}

export interface INetworkSwitch {
  id?: number;
  interfaceName?: string;
  sshHost?: string;
}

export class NetworkSwitch implements INetworkSwitch {
  constructor(public id?: number, public interfaceName?: string, public sshHost?: string) {}
}

export interface NetworkStatus {
  networkSwitchId: number;
  port: string;
  status: ConnectionStatus;
  speed: number;
  maxPossibleSpeed: number;
  lastUpdate: dayjs.Dayjs;
}

export enum ConnectionStatus {
  CONNECTED = 'connected',
  NOTCONNECT = 'notconnect',
  DISABLED = 'disabled',
  ERR_DISABLED = 'err-disabled',
  UNKNOWN = 'unknown',
}
