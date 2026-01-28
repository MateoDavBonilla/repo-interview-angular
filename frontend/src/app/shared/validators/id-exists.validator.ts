import { AsyncValidatorFn, AbstractControl } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { map } from 'rxjs/operators';
import { of } from 'rxjs';

export function idExistsValidator(
  productService: ProductService,
): AsyncValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) return of(null);

    return productService
      .checkIdExists(control.value)
      .pipe(map((exists) => (exists ? { idExists: true } : null)));
  };
}
