import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  AsyncValidatorFn,
} from '@angular/forms';
import { ProductService } from '../../../../core/services/product.service';
import { debounceTime, map } from 'rxjs/operators';
import { Observable, of } from 'rxjs';
import { idExistsValidator } from '../../../../shared/validators/id-exists.validator';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.scss'],
})
export class ProductCreateComponent {
  form: FormGroup;
  submitting = false;
  error: string | null = null;
  today = new Date().toISOString().split('T')[0];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
  ) {
    this.form = this.fb.group({
      id: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(10),
        ],
      ],
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(100),
        ],
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(200),
        ],
      ],
      logo: ['', Validators.required],
      date_release: ['', [Validators.required, minTodayValidator]],
      date_revision: [''],
    });

    this.form.get('date_release')?.valueChanges.subscribe((value) => {
      if (value) {
        const releaseDate = new Date(value);
        const revisionDate = new Date(releaseDate);
        revisionDate.setFullYear(releaseDate.getFullYear() + 1);

        this.form
          .get('date_revision')
          ?.setValue(revisionDate.toISOString().split('T')[0]);
      }
    });

    function minTodayValidator(control: AbstractControl) {
      if (!control.value) {
        return null;
      }

      const selectedDate = new Date(control.value);
      const today = new Date();

      today.setHours(0, 0, 0, 0);
      selectedDate.setHours(0, 0, 0, 0);

      return selectedDate < today ? { minToday: true } : null;
    }
  }
  ngOnInit(): void {
    this.form
      .get('id')
      ?.addAsyncValidators(idExistsValidator(this.productService));

    this.form.get('date_release')?.valueChanges.subscribe((value) => {
      if (!value) return;

      const release = new Date(value);
      release.setFullYear(release.getFullYear() + 1);

      this.form
        .get('date_revision')
        ?.setValue(release.toISOString().split('T')[0]);
    });
  }
  submit(): void {
    if (this.form.invalid) return;

    this.submitting = true;

    this.productService.createProduct(this.form.value).subscribe(() => {
      this.form.reset();
      this.submitting = false;
    });
  }

  reset(): void {
    this.form.reset();
  }

  get f() {
    return this.form.controls;
  }
}
