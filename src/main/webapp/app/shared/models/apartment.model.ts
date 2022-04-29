import { ApartmentTypes } from '../enums/apartment-types.model';
import { ILease } from './lease.model';
import { IAddress } from './address.model';
import { IInternetAccess } from '../../services/internet/internet.model';

export interface IApartment {
  id?: number;
  nr?: string;
  type?: ApartmentTypes;
  maxNumberOfLeases?: number;
  internetAccess?: IInternetAccess | null;
  leases?: ILease[] | null;
  address?: IAddress | null;
}

export class Apartment implements IApartment {
  constructor(
    public id?: number,
    public nr?: string,
    public type?: ApartmentTypes,
    public maxNumberOfLeases?: number,
    public internetAccess?: IInternetAccess | null,
    public leases?: ILease[] | null,
    public address?: IAddress | null
  ) {}
}
