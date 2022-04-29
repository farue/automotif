import dayjs from 'dayjs/esm';

export enum TransactionBookType {
  CASH = 'CASH',
  REVENUE = 'REVENUE',
  DEPOSIT = 'DEPOSIT',
}

export interface ITransactionBook {
  id: number;
  type: TransactionBookType;
  balance: number;
  name?: string | null;
}

export class TransactionBook implements ITransactionBook {
  constructor(public id: number, public type: TransactionBookType, public balance: number, public name?: string | null) {}
}

export interface IBankAccount {
  id?: number;
  name?: string;
  bic?: string;
  iban?: string;
}

export class BankAccount implements IBankAccount {
  constructor(public id?: number, public name?: string, public bic?: string, public iban?: string) {}
}

export interface ITransaction {
  id?: number;
  type?: string;
  bookingDate?: dayjs.Dayjs;
  valueDate?: dayjs.Dayjs;
  value?: number;
  balanceAfter?: number;
  description?: string | null;
  serviceQulifier?: string | null;
  lefts?: ITransaction[] | null;
  transactionBook?: ITransactionBook;
  rights?: ITransaction[] | null;
}

export class Transaction implements ITransaction {
  constructor(
    public id?: number,
    public type?: string,
    public bookingDate?: dayjs.Dayjs,
    public valueDate?: dayjs.Dayjs,
    public value?: number,
    public balanceAfter?: number,
    public description?: string | null,
    public serviceQulifier?: string | null,
    public lefts?: ITransaction[] | null,
    public transactionBook?: ITransactionBook,
    public rights?: ITransaction[] | null
  ) {}
}

export interface IBankTransaction {
  id?: number;
  bookingDate?: dayjs.Dayjs;
  valueDate?: dayjs.Dayjs;
  value?: number;
  balanceAfter?: number;
  type?: string | null;
  description?: string | null;
  customerRef?: string | null;
  gvCode?: string | null;
  endToEnd?: string | null;
  primanota?: string | null;
  creditor?: string | null;
  mandate?: string | null;
  bankAccount?: IBankAccount;
  contraBankAccount?: IBankAccount | null;
  lefts?: IBankTransaction[] | null;
  transactionBook?: ITransactionBook;
  rights?: IBankTransaction[] | null;
}

export class BankTransaction implements IBankTransaction {
  constructor(
    public id?: number,
    public bookingDate?: dayjs.Dayjs,
    public valueDate?: dayjs.Dayjs,
    public value?: number,
    public balanceAfter?: number,
    public type?: string | null,
    public description?: string | null,
    public customerRef?: string | null,
    public gvCode?: string | null,
    public endToEnd?: string | null,
    public primanota?: string | null,
    public creditor?: string | null,
    public mandate?: string | null,
    public bankAccount?: IBankAccount,
    public contraBankAccount?: IBankAccount | null,
    public lefts?: IBankTransaction[] | null,
    public transactionBook?: ITransactionBook,
    public rights?: IBankTransaction[] | null
  ) {}
}

export interface IInternalTransaction {
  id?: number;
  type?: string;
  bookingDate?: dayjs.Dayjs;
  valueDate?: dayjs.Dayjs;
  value?: number;
  balanceAfter?: number;
  description?: string | null;
  serviceQulifier?: string | null;
  issuer?: string;
  recipient?: string | null;
  lefts?: IInternalTransaction[] | null;
  transactionBook?: ITransactionBook;
  rights?: IInternalTransaction[] | null;
}

export class InternalTransaction implements IInternalTransaction {
  constructor(
    public id?: number,
    public type?: string,
    public bookingDate?: dayjs.Dayjs,
    public valueDate?: dayjs.Dayjs,
    public value?: number,
    public balanceAfter?: number,
    public description?: string | null,
    public serviceQulifier?: string | null,
    public issuer?: string,
    public recipient?: string | null,
    public lefts?: IInternalTransaction[] | null,
    public transactionBook?: ITransactionBook,
    public rights?: IInternalTransaction[] | null
  ) {}
}

export interface ITransactionOverview {
  balanceNow?: number;
  deposit?: number;
  transactions?: ITransaction[];
}

export class TransactionOverview implements ITransactionOverview {
  constructor(public balanceNow?: number, public deposit?: number, public transactions?: ITransaction[]) {}
}
