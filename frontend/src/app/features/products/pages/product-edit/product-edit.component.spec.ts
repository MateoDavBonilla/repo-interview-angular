import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductEditComponent } from './product-edit.component';
import { ProductService } from '../../../../core/services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

describe('ProductEditComponent', () => {
  let component: ProductEditComponent;
  let fixture: ComponentFixture<ProductEditComponent>;
  let productService: jasmine.SpyObj<ProductService>;

  const mockProduct = {
    id: 'prod-1',
    name: 'Producto Edit',
    description: 'Descripción válida',
    logo: 'logo.png',
    date_release: '2024-01-01',
    date_revision: '2025-01-01',
  };

  beforeEach(async () => {
    const productSpy = jasmine.createSpyObj('ProductService', [
      'getProductById',
      'updateProduct',
    ]);

    await TestBed.configureTestingModule({
      imports: [ProductEditComponent, ReactiveFormsModule, RouterTestingModule],
      providers: [
        { provide: ProductService, useValue: productSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'prod-1',
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductEditComponent);
    component = fixture.componentInstance;
    productService = TestBed.inject(
      ProductService,
    ) as jasmine.SpyObj<ProductService>;

    productService.getProductById.and.returnValue(of(mockProduct));
    productService.updateProduct.and.returnValue(of(mockProduct));

    fixture.detectChanges();
  });
  it('debe cargar el producto al iniciar', () => {
    expect(productService.getProductById).toHaveBeenCalledWith('prod-1');
    expect(component.form.value.name).toBe('Producto Edit');
  });
  it('debe tener el campo ID deshabilitado', () => {
    const idControl = component.form.get('id');
    expect(idControl?.disabled).toBeTrue();
  });
  it('debe llamar updateProduct al enviar el formulario', () => {
    component.submit();

    expect(productService.updateProduct).toHaveBeenCalledWith(
      'prod-1',
      jasmine.objectContaining({
        name: 'Producto Edit',
      }),
    );
  });
});
