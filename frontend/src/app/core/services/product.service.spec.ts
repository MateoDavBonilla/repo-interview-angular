import { TestBed } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { environment } from '../../../environments/environment';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  const apiUrl = `${environment.apiUrl}/bp/products`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService],
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe obtener productos', () => {
    const mockProducts = [{ id: '1', name: 'Producto A' }];

    service.getProducts().subscribe((products) => {
      expect(products.length).toBe(1);
      expect(products[0].name).toBe('Producto A');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('GET');
    req.flush({ data: mockProducts });
  });

  it('debe crear un producto', () => {
    const product = { id: '2', name: 'Producto B' };

    service.createProduct(product as any).subscribe((resp) => {
      expect(resp.id).toBe('2');
    });

    const req = httpMock.expectOne(apiUrl);
    expect(req.request.method).toBe('POST');
    req.flush({ data: product });
  });

  it('debe eliminar un producto', () => {
    service.deleteProduct('1').subscribe((resp) => {
      expect(resp).toBeNull();
    });

    const req = httpMock.expectOne(`${apiUrl}/1`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('debe retornar true si el ID ya existe', () => {
    service.checkIdExists('prod-1').subscribe((exists) => {
      expect(exists).toBeTrue();
    });

    const req = httpMock.expectOne(`${apiUrl}/verification/prod-1`);
    expect(req.request.method).toBe('GET');

    req.flush(true);
  });

  it('debe retornar false si el ID no existe', () => {
    service.checkIdExists('prod-1').subscribe((exists) => {
      expect(exists).toBeFalse();
    });

    const req = httpMock.expectOne(`${apiUrl}/verification/prod-1`);
    expect(req.request.method).toBe('GET');

    req.flush(false);
  });

  it('debe retornar false si ocurre un error en la verificación', () => {
    service.checkIdExists('prod-1').subscribe((exists) => {
      expect(exists).toBeFalse();
    });

    const req = httpMock.expectOne(`${apiUrl}/verification/prod-1`);
    req.error(new ProgressEvent('Network error'));
  });

  it('debe lanzar error si falla getProducts', () => {
    service.getProducts().subscribe({
      next: () => fail('No debería emitir productos'),
      error: (err) => {
        expect(err).toBeTruthy();
      },
    });

    const req = httpMock.expectOne(apiUrl);
    req.error(new ProgressEvent('Network error'));
  });

  it('debe lanzar error si falla createProduct', () => {
    const product = {
      id: 'p1',
      name: 'Test',
      description: 'Desc',
      logo: 'logo.png',
      date_release: '2024-01-01',
      date_revision: '2025-01-01',
    };

    service.createProduct(product as any).subscribe({
      next: () => fail('No debería emitir next'),
      error: (err) => {
        expect(err).toBeTruthy();
      },
    });

    const req = httpMock.expectOne(apiUrl);
    req.error(new ProgressEvent('Network error'));
  });

  it('debe lanzar error si falla updateProduct', () => {
    const product = {
      id: 'p1',
      name: 'Test',
      description: 'Desc',
      logo: 'logo.png',
      date_release: '2024-01-01',
      date_revision: '2025-01-01',
    };

    service.updateProduct('p1', product as any).subscribe({
      next: () => fail('No debería emitir next'),
      error: (err) => {
        expect(err).toBeTruthy();
      },
    });

    const req = httpMock.expectOne(`${apiUrl}/p1`);
    req.error(new ProgressEvent('Network error'));
  });
});
