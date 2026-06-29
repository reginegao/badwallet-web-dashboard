import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from '@angular/forms';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { WalletApiService } from '../features/wallet-management/wallet-api';

export function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const value = `${control.value ?? ''}`.trim();
  if (!value) {
    return null;
  }

  const isValid = /^221?[0-9]{9}$/.test(value) || /^[0-9]{9}$/.test(value);
  return isValid ? null : { invalidPhone: true };
}

export function differentPhoneValidator(currentPhone: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const destination = `${control.get('destination')?.value ?? ''}`.trim();
    const normalizedCurrent = `${currentPhone}`.trim();

    if (!destination || !normalizedCurrent) {
      return null;
    }

    return destination === normalizedCurrent ? { samePhone: true } : null;
  };
}

export function walletExistsValidator(walletApi: WalletApiService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    const destination = `${control.get('destination')?.value ?? ''}`.trim();
    if (!destination) {
      return of(null);
    }

    return walletApi.getWalletByPhone(destination).pipe(
      map(() => null),
      catchError(() => of({ walletNotFound: true }))
    );
  };
}
