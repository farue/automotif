import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Membership } from '../members/members.model';

@Injectable({ providedIn: 'root' })
export class AdminStateService {
  _selectedMembership$: BehaviorSubject<Membership | null> = new BehaviorSubject<Membership | null>(null);
  selectedMembership$: Observable<Membership | null> = this._selectedMembership$.asObservable();
}
