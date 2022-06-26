import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { AdministrationModule } from './administration.module';
import { AdministrationComponent } from './administration.component';

export const ADMINSTRATION_ROUTE: Route = {
  path: '',
  component: AdministrationComponent,
  data: {
    pageTitle: 'admin.administration.title',
  },
};

@NgModule({
  imports: [AdministrationModule, RouterModule.forChild([ADMINSTRATION_ROUTE])],
})
export class AdministrationRoutingModule {}
