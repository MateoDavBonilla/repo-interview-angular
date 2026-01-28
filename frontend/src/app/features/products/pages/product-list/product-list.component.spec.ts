import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductListComponent } from './product-list.component';
import { ProductService } from '../../../../core/services/product.service';
import { of } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;
  let productService: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProductService', ['getProducts']);

    await TestBed.configureTestingModule({
      imports: [ProductListComponent, RouterTestingModule],
      providers: [{ provide: ProductService, useValue: spy }],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    productService = TestBed.inject(
      ProductService,
    ) as jasmine.SpyObj<ProductService>;
  });

  it('debe cargar productos al iniciar', () => {
    productService.getProducts.and.returnValue(
      of([{ id: '1', name: 'Producto Test', description: '' }] as any),
    );

    fixture.detectChanges();

    expect(component.products.length).toBe(1);
    expect(component.loading).toBeFalse();
  });

  it('debe filtrar productos por nombre', () => {
    component.products = [
      { id: '1', name: 'Cuenta Corriente' },
      { id: '2', name: 'Tarjeta Crédito' },
    ] as any;

    component.searchTerm = 'cuenta';
    component.applyFilters();

    expect(component.filteredProducts.length).toBe(1);
    expect(component.filteredProducts[0].name).toContain('Cuenta');
  });

  it('debe cargar productos al iniciar', () => {
    productService.getProducts.and.returnValue(
      of([{ id: '1', name: 'Producto Test', description: '' }] as any),
    );

    component.loadProducts();

    expect(component.products.length).toBe(1);
    expect(component.loading).toBeFalse();
  });

  it('debe abrir el modal de eliminación', () => {
    const product = { id: '1', name: 'Test' } as any;

    component.productToDelete = product;
    component.showDeleteModal = true;

    expect(component.showDeleteModal).toBeTrue();
    expect(component.productToDelete).toEqual(product);
  });
});
