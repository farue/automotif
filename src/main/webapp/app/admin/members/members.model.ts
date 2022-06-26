import dayjs from 'dayjs/esm';
import { Apartment } from '../../shared/models/apartment.model';
import { TransactionBookType } from '../../services/transaction/transaction.model';
import { NetworkStatus } from '../../services/internet/internet.model';

export interface CommonMembership {
  lease: Lease;
  transactionBook: TransactionBook;
  apartment: Apartment;
  internet: Internet;
}

export interface MembershipByMember extends CommonMembership {
  member: Member;
}

export interface Membership extends CommonMembership {
  members?: Member[];
}

export interface Member {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  emailConfirmed: boolean;
  memberVerified: boolean;
}

export interface Lease {
  id: number;
  start: dayjs.Dayjs;
  end: dayjs.Dayjs;
}

export interface TransactionBook {
  id: number;
  name: string;
  type: TransactionBookType;
  balance: number;
}

export interface Internet {
  ip: string;
  networkSwitch: string;
  switchport: string;
  status?: NetworkStatus;
}
