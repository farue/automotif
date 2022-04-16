import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: 'statutes',
        loadChildren: () => import('./statutes/statutes.module').then(m => m.StatutesModule),
      },
      {
        path: 'about',
        loadChildren: () => import('./about/about.module').then(m => m.AboutModule),
      },
    ]),
  ],
  // declarations: [ApplicationComponent, ContactsComponent, FeeComponent, ProtocolsComponent, RegistrationComponent]
})
export class InfoRoutingModule {}
