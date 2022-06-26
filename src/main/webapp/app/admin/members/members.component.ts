import { Component, OnInit, ViewChild } from '@angular/core';
import { MembersService } from './members.service';
import { MatSort } from '@angular/material/sort';
import { CommonMembership, Member, Membership, MembershipByMember } from './members.model';
import { FormBuilder } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { get } from 'lodash-es';
import { finalize } from 'rxjs/operators';
import { ConnectionStatus } from '../../services/internet/internet.model';

enum Grouping {
  MEMBERS,
  MEMBERSHIPS,
}

enum MembershipColumns {
  MEMBERSHIP_ID = 'lease.id',
  APARTMENT = 'apartment',
  MEMBERS = 'members',
  LEASE_START = 'lease.start',
  LEASE_END = 'lease.end',
  BALANCE = 'transactionBook.balance',
  INTERNET_STATUS = 'internet.status.status',
}

enum MembershipByMembersColumns {
  MEMBER_ID = 'member.id',
  APARTMENT = 'apartment',
  FIRST_NAME = 'member.firstName',
  LAST_NAME = 'member.lastName',
  EMAIL = 'member.email',
  LEASE_START = 'lease.start',
  LEASE_END = 'lease.end',
  BALANCE = 'transactionBook.balance',
  INTERNET_STATUS = 'internet.status.status',
  VERIFIED = 'member.memberVerified',
}

@Component({
  selector: 'jhi-members',
  templateUrl: './members.component.html',
  styleUrls: ['./members.component.scss'],
})
export class MembersComponent implements OnInit {
  private _memberships: Membership[] | null = null;
  private _membershipByMembers: MembershipByMember[] | null = null;

  loading = false;

  Grouping = Grouping;

  groupingSelection = this.fb.control(Grouping.MEMBERS);

  MembershipColumns = MembershipColumns;
  membershipColumns = Object.values(MembershipColumns);
  membershipsDatasource: MatTableDataSource<Membership> = new MatTableDataSource<Membership>();

  MembershipByMembersColumns = MembershipByMembersColumns;
  membershipByMembersColumns = Object.values(MembershipByMembersColumns);
  membershipByMembersDatasource: MatTableDataSource<MembershipByMember> = new MatTableDataSource<MembershipByMember>();

  constructor(private membersService: MembersService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.loading = true;
    this.membersService
      .get()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe(memberships => this.initMemberships(memberships));
  }

  @ViewChild('membershipByMemberSort')
  set membershipByMemberSort(sort: MatSort) {
    this.membershipByMembersDatasource.sort = sort;
    this.membershipByMembersDatasource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case MembershipByMembersColumns.MEMBER_ID:
          return item.member.id;
        case MembershipByMembersColumns.APARTMENT:
          return this.getApartmentComparableString(item);
        case MembershipByMembersColumns.LEASE_START:
          return item.lease.start.toISOString();
        case MembershipByMembersColumns.LEASE_END:
          return item.lease.end.toISOString();
        case MembershipByMembersColumns.INTERNET_STATUS:
          return this.getInternetComparableNumber(item);
        default:
          return get(item, property) as string | number;
      }
    };
  }

  @ViewChild('membershipSort')
  set membershipSort(sort: MatSort) {
    this.membershipsDatasource.sort = sort;
    this.membershipsDatasource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case MembershipColumns.APARTMENT:
          return this.getApartmentComparableString(item);
        case MembershipColumns.MEMBERS:
          return this.getMemberNames(item);
        case MembershipColumns.LEASE_START:
          return item.lease.start.toISOString();
        case MembershipColumns.LEASE_END:
          return item.lease.end.toISOString();
        case MembershipByMembersColumns.INTERNET_STATUS:
          return this.getInternetComparableNumber(item);
        default:
          return get(item, property) as string | number;
      }
    };
  }

  get memberships(): Membership[] {
    return this._memberships ?? [];
  }

  get membershipByMembers(): MembershipByMember[] {
    return this._membershipByMembers ?? [];
  }

  initMemberships(memberships: Membership[]): void {
    this._memberships = memberships;

    if (!this._membershipByMembers) {
      this._membershipByMembers = [];
      for (const membership of this._memberships) {
        if (membership.members) {
          for (const member of membership.members) {
            const membershipByMember: MembershipByMember = {
              member,
              apartment: membership.apartment,
              internet: membership.internet,
              lease: membership.lease,
              transactionBook: membership.transactionBook,
            };
            this._membershipByMembers.push(membershipByMember);
          }
        }
      }
    }
    this.membershipsDatasource.data = this.memberships;
    this.membershipByMembersDatasource.data = this.membershipByMembers;
  }

  getApartment(membership: CommonMembership): string {
    return `${membership.apartment.address?.streetNumber ?? ''}/${membership.apartment.nr ?? ''}`;
  }

  getApartmentComparableString(membership: CommonMembership): string {
    const streetNumber = membership.apartment.address?.streetNumber ?? '';
    let apartmentNumber = membership.apartment.nr ?? '';
    if (apartmentNumber.length < 2) {
      apartmentNumber = `0${apartmentNumber}`;
    }
    return `${streetNumber}/${apartmentNumber}`;
  }

  getInternetComparableNumber(membership: CommonMembership): number {
    const internet = membership.internet;
    if (!internet.status) {
      return -1;
    }
    switch (internet.status.status) {
      case ConnectionStatus.CONNECTED:
        return 10 * internet.status.speed;
      case ConnectionStatus.UNKNOWN:
        return 0;
      case ConnectionStatus.DISABLED:
        return 1;
      case ConnectionStatus.NOTCONNECT:
        return 2;
      case ConnectionStatus.ERR_DISABLED:
        return 3;
    }
  }

  getMemberNames(membership: Membership): string {
    return membership.members?.map(m => this.getMemberName(m)).join(', ') ?? '';
  }

  getMemberName(member: Member): string {
    return `${member.firstName} ${member.lastName}`;
  }
}
