import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { OverviewModule } from './overview.module';
import { OVERVIEW_ROUTE } from './overview.route';

@NgModule({
  imports: [OverviewModule, RouterModule.forChild([OVERVIEW_ROUTE])],
})
export class OverviewRoutingModule {}
