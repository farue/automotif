import { Inject, Injectable, Optional } from '@angular/core';
import { DateAdapter, MAT_DATE_LOCALE } from '@angular/material/core';
import { DatetimeAdapter } from '@ng-matero/extensions/core';

import dayjs from 'dayjs/esm';
import { DayJsDateAdapterOptions, MAT_DAYJS_DATE_ADAPTER_OPTIONS } from '../material/dayjs-date-adapter';

function range<T>(length: number, valueFunction: (index: number) => T): T[] {
  const valuesArray = Array(length);
  for (let i = 0; i < length; i++) {
    valuesArray[i] = valueFunction(i);
  }
  return valuesArray as T[];
}

@Injectable()
export class DayjsDatetimeAdapter extends DatetimeAdapter<dayjs.Dayjs> {
  private _localeData!: {
    firstDayOfWeek: number;
    longMonths: string[];
    shortMonths: string[];
    dates: string[];
    hours: string[];
    minutes: string[];
    longDaysOfWeek: string[];
    shortDaysOfWeek: string[];
    narrowDaysOfWeek: string[];
  };

  private _useUtc = false;

  constructor(
    @Optional() @Inject(MAT_DATE_LOCALE) matDateLocale: string,
    @Optional()
    @Inject(MAT_DAYJS_DATE_ADAPTER_OPTIONS)
    matDayjsAdapterOptions: DayJsDateAdapterOptions,
    _delegate: DateAdapter<dayjs.Dayjs>
  ) {
    super(_delegate);
    // this.setLocale(matDateLocale || dayjs.locale());
    this.setLocale('en');
    this._useUtc = matDayjsAdapterOptions.useUtc!;
  }

  setLocale(locale: string): void {
    super.setLocale(locale);

    const dayjsLocaleData = dayjs.localeData();
    this._localeData = {
      firstDayOfWeek: dayjsLocaleData.firstDayOfWeek(),
      longMonths: dayjsLocaleData.months(),
      shortMonths: dayjsLocaleData.monthsShort(),
      dates: range(31, i => super.createDate(2017, 0, i + 1).format('D')),
      hours: range(24, i => this.createDatetime(2017, 0, 1, i, 0).format('H')),
      minutes: range(60, i => this.createDatetime(2017, 0, 1, 1, i).format('m')),
      longDaysOfWeek: dayjsLocaleData.weekdays(),
      shortDaysOfWeek: dayjsLocaleData.weekdaysShort(),
      narrowDaysOfWeek: dayjsLocaleData.weekdaysMin(),
    };
  }

  getHour(date: dayjs.Dayjs): number {
    return super.clone(date).hour();
  }

  getMinute(date: dayjs.Dayjs): number {
    return super.clone(date).minute();
  }

  isInNextMonth(startDate: dayjs.Dayjs, endDate: dayjs.Dayjs): boolean {
    const nextMonth = this.getDateInNextMonth(startDate);
    return super.sameMonthAndYear(nextMonth, endDate);
  }

  createDatetime(year: number, month: number, day: number, hour: number, minute: number): dayjs.Dayjs {
    // Check for invalid month and date (except upper bound on date which we have to check after
    // creating the Date).
    if (month < 0 || month > 11) {
      throw Error(`Invalid month index "${month}". Month index has to be between 0 and 11.`);
    }

    if (day < 1) {
      throw Error(`Invalid date "${day}". Date has to be greater than 0.`);
    }

    if (hour < 0 || hour > 23) {
      throw Error(`Invalid hour "${hour}". Hour has to be between 0 and 23.`);
    }

    if (minute < 0 || minute > 59) {
      throw Error(`Invalid minute "${minute}". Minute has to be between 0 and 59.`);
    }

    let result = dayjs(new Date(year, month, day, hour, minute));
    if (this._useUtc) {
      result = result.utc();
    }

    // If the result isn't valid, the date must have been out of bounds for this month.
    if (!result.isValid()) {
      throw Error(`Invalid date "${day}" for month with index "${month}".`);
    }

    return result;
  }

  getFirstDateOfMonth(date: dayjs.Dayjs): dayjs.Dayjs {
    return super.clone(date).startOf('month');
  }

  getHourNames(): string[] {
    return this._localeData.hours;
  }

  getMinuteNames(): string[] {
    return this._localeData.minutes;
  }

  addCalendarHours(date: dayjs.Dayjs, hours: number): dayjs.Dayjs {
    return super.clone(date).add(hours, 'h');
  }

  addCalendarMinutes(date: dayjs.Dayjs, minutes: number): dayjs.Dayjs {
    return super.clone(date).add(minutes, 'm');
  }

  deserialize(value: any): dayjs.Dayjs | null {
    return this._delegate.deserialize(value);
  }

  parse(value: any, parseFormat: string): dayjs.Dayjs | null {
    const formats = parseFormat.split(' ');
    if (formats.length < 2) {
      return this._delegate.parse(value, parseFormat);
    }
    return dayjs(value, parseFormat, this.locale);
  }

  private getDateInNextMonth(date: dayjs.Dayjs): dayjs.Dayjs {
    return super.clone(date).date(1).add(1, 'm');
  }
}
