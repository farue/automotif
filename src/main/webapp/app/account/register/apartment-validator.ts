import { AbstractControl, AsyncValidator, ValidationErrors } from '@angular/forms';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, first, map, tap } from 'rxjs/operators';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { IApartment } from '../../shared/models/apartment.model';
import { ApartmentService } from '../../shared/service/apartment.service';

@Injectable({ providedIn: 'root' })
export class ApartmentValidator implements AsyncValidator {
  apartment: IApartment | null = null;

  constructor(private apartmentService: ApartmentService) {}

  validate(control: AbstractControl): Promise<ValidationErrors | null> | Observable<ValidationErrors | null> {
    this.apartment = null;
    return this.apartmentService.getByNr(control.value).pipe(
      first(),
      map((response: HttpResponse<IApartment>) => response.body),
      tap((apartment: IApartment | null) => (this.apartment = apartment)),
      map((apartment: IApartment | null) => (apartment == null ? { invalidApartment: true } : null)),
      catchError((err: HttpErrorResponse) => {
        if (err.status === 404) {
          return of({ invalidApartment: true });
        }
        return of(null);
      })
    );
  }
}
