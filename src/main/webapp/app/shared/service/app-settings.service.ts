import { BehaviorSubject, Observable } from 'rxjs';
import { Injectable } from '@angular/core';

export interface Settings {
  hasSidenav: boolean;
  showSidenav: boolean;
}

@Injectable({ providedIn: 'root' })
export class AppSettingsService {
  private _settings: BehaviorSubject<Settings>;
  settings$: Observable<Settings>;

  constructor() {
    const settings: Settings = {
      hasSidenav: false,
      showSidenav: true,
    };
    this._settings = new BehaviorSubject<Settings>(settings);
    this.settings$ = this._settings.asObservable();
  }

  updateSetting(setting: Partial<Settings>): void {
    const oldSettings = this._settings.getValue();
    const newSettings: Settings = { ...oldSettings, ...setting };
    this._settings.next(newSettings);
  }
}
