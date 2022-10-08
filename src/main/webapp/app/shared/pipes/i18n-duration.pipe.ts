import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'i18nDuration',
})
export class I18nDurationPipe implements PipeTransform {
  transform(value: plugin.Duration | string | number | null | undefined, format = 'HH:mm'): string | null {
    if (value == null || value === '' || value !== value) {
      return null;
    }
    if (typeof value === 'string') {
      return value;
    }
    if (typeof value !== 'number') {
      value = value.as('ms');
    }

    return I18nDurationPipe.formatMs(value, format);
  }

  private static formatMs(ms: number, format: string): string {
    return format.replace(/HH|H|mm|m|ss|s/g, match => {
      switch (match) {
        case 'H':
        case 'HH': {
          const hours = Math.floor(ms / (1000 * 60 * 60));
          const hoursStr = String(hours);
          return match === 'HH' ? this.pad(hoursStr) : hoursStr;
        }
        case 'm':
        case 'mm': {
          const minutes = Math.floor((ms / (1000 * 60)) % 60);
          const minutesStr = String(minutes);
          return match === 'mm' ? this.pad(minutesStr) : minutesStr;
        }
        case 's':
        case 'ss': {
          const seconds = Math.floor((ms / 1000) % 60);
          const secondsStr = String(seconds);
          return match === 'ss' ? this.pad(secondsStr) : secondsStr;
        }
        default:
          return match;
      }
    });
  }

  private static pad(str: string): string {
    return str.length < 2 ? '0' + str : str;
  }
}
