import { Component, OnDestroy, OnInit } from '@angular/core';
import { AppSettingsService } from '../../shared/service/app-settings.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'jhi-administration',
  templateUrl: './administration.component.html',
  styleUrls: ['./administration.component.scss'],
})
export class AdministrationComponent implements OnInit, OnDestroy {
  showSidenav$ = this.appSettingsService.settings$.pipe(map(settings => settings.showSidenav));

  constructor(private appSettingsService: AppSettingsService) {}

  ngOnInit(): void {
    this.appSettingsService.updateSetting({ hasSidenav: true, showSidenav: true });
  }

  ngOnDestroy(): void {
    this.appSettingsService.updateSetting({ hasSidenav: false });
  }

  closeSidenav(): void {
    this.appSettingsService.updateSetting({ showSidenav: false });
  }
}
