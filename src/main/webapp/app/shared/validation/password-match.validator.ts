import { AbstractControl, FormControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';

export const PASSWORD_MISMATCH = 'passwordMismatch';

export class PasswordMismatchErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null): boolean {
    return !!control?.touched && !!control.parent && control.parent.hasError(PASSWORD_MISMATCH);
  }
}

export function passwordsMatchValidator(passwordControlName: string, passwordConfirmControlName: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = control.get(passwordControlName);
    const confirmPassword = control.get(passwordConfirmControlName);
    return password && confirmPassword && password.value !== confirmPassword.value ? { [PASSWORD_MISMATCH]: true } : null;
  };
}
