import { NgModule } from '@angular/core';
import { DatetimeAdapter, MTX_DATETIME_FORMATS } from '@ng-matero/extensions/core';
import { DayjsDatetimeAdapter } from './dayjs-datetime-adapter';
import { MTX_DAYJS_DATETIME_FORMATS } from './dayjs-datetime-formats';

@NgModule({
  providers: [
    {
      provide: DatetimeAdapter,
      useClass: DayjsDatetimeAdapter,
      // deps: [MAT_DATE_LOCALE, MAT_DAYJS_DATE_ADAPTER_OPTIONS]
    },
  ],
})
export class DayjsDatetimeModule {}

@NgModule({
  imports: [DayjsDatetimeModule],
  providers: [{ provide: MTX_DATETIME_FORMATS, useValue: MTX_DAYJS_DATETIME_FORMATS }],
})
export class MtxDayjsDatetimeModule {}
