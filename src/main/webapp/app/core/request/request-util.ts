import { HttpParams } from '@angular/common/http';

export interface PaginationParams {
  page?: number;
  size?: number;
  sort?: string[];
}

export function createRequestOption(req?: any): HttpParams {
  let options: HttpParams = new HttpParams();

  if (req) {
    Object.keys(req).forEach(key => {
      const value = req[key];
      if (Array.isArray(value)) {
        value.forEach(val => {
          options = options.append(key, val);
        });
      } else {
        options = options.set(key, value);
      }
    });
  }

  return options;
}
