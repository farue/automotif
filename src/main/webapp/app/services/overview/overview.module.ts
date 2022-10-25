import { NgModule } from '@angular/core';
import { SharedModule } from 'app/shared/shared.module';
import { OverviewComponent } from './overview.component';
import { WashingModule } from '../washing/washing.module';
import { TransactionModule } from '../transaction/transaction.module';
import { InternetModule } from '../internet/internet.module';
import { RouterModule } from '@angular/router';
import { UiModule } from '../../ui/ui.module';

@NgModule({
  imports: [SharedModule, WashingModule, TransactionModule, InternetModule, RouterModule, UiModule],
  declarations: [OverviewComponent],
})
export class OverviewModule {}
