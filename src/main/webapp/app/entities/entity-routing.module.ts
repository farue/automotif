import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

@NgModule({
  imports: [
    RouterModule.forChild([
      {
        path: 'tenant',
        data: { pageTitle: 'automotifApp.tenant.home.title' },
        loadChildren: () => import('./tenant/tenant.module').then(m => m.TenantModule),
      },
      {
        path: 'team',
        data: { pageTitle: 'automotifApp.team.home.title' },
        loadChildren: () => import('./team/team.module').then(m => m.TeamModule),
      },
      {
        path: 'lease',
        data: { pageTitle: 'automotifApp.lease.home.title' },
        loadChildren: () => import('./lease/lease.module').then(m => m.LeaseModule),
      },
      {
        path: 'apartment',
        data: { pageTitle: 'automotifApp.apartment.home.title' },
        loadChildren: () => import('./apartment/apartment.module').then(m => m.ApartmentModule),
      },
      {
        path: 'address',
        data: { pageTitle: 'automotifApp.address.home.title' },
        loadChildren: () => import('./address/address.module').then(m => m.AddressModule),
      },
      {
        path: 'security-policy',
        data: { pageTitle: 'automotifApp.securityPolicy.home.title' },
        loadChildren: () => import('./security-policy/security-policy.module').then(m => m.SecurityPolicyModule),
      },
      {
        path: 'internet-access',
        data: { pageTitle: 'automotifApp.internetAccess.home.title' },
        loadChildren: () => import('./internet-access/internet-access.module').then(m => m.InternetAccessModule),
      },
      {
        path: 'internal-transaction',
        data: { pageTitle: 'automotifApp.internalTransaction.home.title' },
        loadChildren: () => import('./internal-transaction/internal-transaction.module').then(m => m.InternalTransactionModule),
      },
      {
        path: 'tenant-communication',
        data: { pageTitle: 'automotifApp.tenantCommunication.home.title' },
        loadChildren: () => import('./tenant-communication/tenant-communication.module').then(m => m.TenantCommunicationModule),
      },
      {
        path: 'activity',
        data: { pageTitle: 'automotifApp.activity.home.title' },
        loadChildren: () => import('./activity/activity.module').then(m => m.ActivityModule),
      },
      {
        path: 'communication',
        data: { pageTitle: 'automotifApp.communication.home.title' },
        loadChildren: () => import('./communication/communication.module').then(m => m.CommunicationModule),
      },
      {
        path: 'laundry-machine',
        data: { pageTitle: 'automotifApp.laundryMachine.home.title' },
        loadChildren: () => import('./laundry-machine/laundry-machine.module').then(m => m.LaundryMachineModule),
      },
      {
        path: 'laundry-machine-program',
        data: { pageTitle: 'automotifApp.laundryMachineProgram.home.title' },
        loadChildren: () => import('./laundry-machine-program/laundry-machine-program.module').then(m => m.LaundryMachineProgramModule),
      },
      {
        path: 'wash-history',
        data: { pageTitle: 'automotifApp.washHistory.home.title' },
        loadChildren: () => import('./wash-history/wash-history.module').then(m => m.WashHistoryModule),
      },
      {
        path: 'global-setting',
        data: { pageTitle: 'automotifApp.globalSetting.home.title' },
        loadChildren: () => import('./global-setting/global-setting.module').then(m => m.GlobalSettingModule),
      },
      {
        path: 'network-switch',
        data: { pageTitle: 'automotifApp.networkSwitch.home.title' },
        loadChildren: () => import('./network-switch/network-switch.module').then(m => m.NetworkSwitchModule),
      },
      {
        path: 'transaction-book',
        data: { pageTitle: 'automotifApp.transactionBook.home.title' },
        loadChildren: () => import('./transaction-book/transaction-book.module').then(m => m.TransactionBookModule),
      },
      {
        path: 'team-membership',
        data: { pageTitle: 'automotifApp.teamMembership.home.title' },
        loadChildren: () => import('./team-membership/team-membership.module').then(m => m.TeamMembershipModule),
      },
      {
        path: 'bank-account',
        data: { pageTitle: 'automotifApp.bankAccount.home.title' },
        loadChildren: () => import('./bank-account/bank-account.module').then(m => m.BankAccountModule),
      },
      {
        path: 'bank-transaction',
        data: { pageTitle: 'automotifApp.bankTransaction.home.title' },
        loadChildren: () => import('./bank-transaction/bank-transaction.module').then(m => m.BankTransactionModule),
      },
      {
        path: 'network-switch-status',
        data: { pageTitle: 'automotifApp.networkSwitchStatus.home.title' },
        loadChildren: () => import('./network-switch-status/network-switch-status.module').then(m => m.NetworkSwitchStatusModule),
      },
      {
        path: 'laundry-program',
        data: { pageTitle: 'automotifApp.laundryProgram.home.title' },
        loadChildren: () => import('./laundry-program/laundry-program.module').then(m => m.LaundryProgramModule),
      },
      {
        path: 'broadcast-message',
        data: { pageTitle: 'automotifApp.broadcastMessage.home.title' },
        loadChildren: () => import('./broadcast-message/broadcast-message.module').then(m => m.BroadcastMessageModule),
      },
      {
        path: 'broadcast-message-text',
        data: { pageTitle: 'automotifApp.broadcastMessageText.home.title' },
        loadChildren: () => import('./broadcast-message-text/broadcast-message-text.module').then(m => m.BroadcastMessageTextModule),
      },
      {
        path: 'timesheet',
        data: { pageTitle: 'automotifApp.timesheet.home.title' },
        loadChildren: () => import('./timesheet/timesheet.module').then(m => m.TimesheetModule),
      },
      {
        path: 'timesheet-time',
        data: { pageTitle: 'automotifApp.timesheetTime.home.title' },
        loadChildren: () => import('./timesheet-time/timesheet-time.module').then(m => m.TimesheetTimeModule),
      },
      {
        path: 'timesheet-timer',
        data: { pageTitle: 'automotifApp.timesheetTimer.home.title' },
        loadChildren: () => import('./timesheet-timer/timesheet-timer.module').then(m => m.TimesheetTimerModule),
      },
      {
        path: 'timesheet-task',
        data: { pageTitle: 'automotifApp.timesheetTask.home.title' },
        loadChildren: () => import('./timesheet-task/timesheet-task.module').then(m => m.TimesheetTaskModule),
      },
      {
        path: 'timesheet-project',
        data: { pageTitle: 'automotifApp.timesheetProject.home.title' },
        loadChildren: () => import('./timesheet-project/timesheet-project.module').then(m => m.TimesheetProjectModule),
      },
      {
        path: 'timesheet-project-member',
        data: { pageTitle: 'automotifApp.timesheetProjectMember.home.title' },
        loadChildren: () => import('./timesheet-project-member/timesheet-project-member.module').then(m => m.TimesheetProjectMemberModule),
      },
      /* jhipster-needle-add-entity-route - JHipster will add entity modules routes here */
    ]),
  ],
})
export class EntityRoutingModule {}
