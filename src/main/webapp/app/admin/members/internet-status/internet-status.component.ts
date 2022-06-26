import { Component, Input } from '@angular/core';
import { ConnectionStatus, NetworkStatus } from '../../../services/internet/internet.model';

@Component({
  selector: 'jhi-internet-status',
  templateUrl: './internet-status.component.html',
  styleUrls: ['./internet-status.component.scss'],
})
export class InternetStatusComponent {
  ConnectionStatus = ConnectionStatus;

  @Input()
  networkStatus?: NetworkStatus | null;

  mapColor(status: ConnectionStatus): string {
    switch (status) {
      case ConnectionStatus.CONNECTED:
        return 'success';
      case ConnectionStatus.NOTCONNECT:
        return 'secondary';
      case ConnectionStatus.DISABLED:
        return 'danger';
      case ConnectionStatus.ERR_DISABLED:
        return 'warning';
      case ConnectionStatus.UNKNOWN:
        return 'light';
    }
  }
}
