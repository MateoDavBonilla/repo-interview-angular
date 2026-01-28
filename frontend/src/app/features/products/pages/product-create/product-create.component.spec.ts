import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductCreateComponent } from './product-create.component';
import { ProductService } from '../../../../core/services/product.service';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';

const mockProduct = {
  id: 'prod-1',
  name: 'Producto Test',
  description: 'Descripción válida',
  logo: 'logo.png',
  date_release: '2024-01-01',
  date_revision: '2025-01-01',
};

describe('ProductCreateComponent', () => {
  let component: ProductCreateComponent;
  let fixture: ComponentFixture<ProductCreateComponent>;
  let productService: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProductService', [
      'createProduct',
      'checkIdExists',
    ]);

    await TestBed.configureTestingModule({
      imports: [ProductCreateComponent, ReactiveFormsModule],
      providers: [{ provide: ProductService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCreateComponent);
    component = fixture.componentInstance;
    productService = TestBed.inject(
      ProductService,
    ) as jasmine.SpyObj<ProductService>;

    productService.checkIdExists.and.returnValue(of(false));
    fixture.detectChanges();
  });

  it('formulario inválido si está vacío', () => {
    expect(component.form.invalid).toBeTrue();
  });

  it('debe llamar createProduct con formulario válido', () => {
    productService.createProduct.and.returnValue(of(mockProduct));

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const validDate = tomorrow.toISOString().split('T')[0];

    component.form.patchValue({
      id: 'prod-1',
      name: 'Producto Test',
      description: 'Descripción válida',
      logo: 'logo.png',
      date_release: validDate,
      date_revision: validDate, 
    });

    expect(component.form.valid).toBeTrue(); 

    component.submit();

    expect(productService.createProduct).toHaveBeenCalled();
  });

  it('debe reiniciar el formulario', () => {
    component.form.patchValue({
      id: 'prod-x',
      name: 'Algo',
      description: 'Algo largo',
      logo: 'logo.png',
      date_release: '2024-01-01',
      date_revision: '2025-01-01',
    });

    component.reset();

    expect(component.form.value.name).toBeNull();
  });
});
