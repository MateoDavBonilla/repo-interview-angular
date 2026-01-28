import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private readonly apiUrl = `${environment.apiUrl}/bp/products`;

  constructor(private http: HttpClient) {}

  getProductById(id: string) {
    return this.getProducts().pipe(
      map((products) => products.find((p) => p.id === id)),
    );
  }

  getProducts(): Observable<Product[]> {
    return this.http.get<{ data: Product[] }>(this.apiUrl).pipe(
      map((response) => response.data),
      catchError(this.handleError),
    );
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<{ data: Product }>(this.apiUrl, product).pipe(
      map((response) => response.data),
      catchError(this.handleError),
    );
  }

  updateProduct(id: string, product: Omit<Product, 'id'>): Observable<Product> {
    return this.http
      .put<{ data: Product }>(`${this.apiUrl}/${id}`, product)
      .pipe(
        map((response) => response.data),
        catchError(this.handleError),
      );
  }

  deleteProduct(id: string): Observable<void> {
    return this.http
      .delete<void>(`${this.apiUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  checkIdExists(id: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/verification/${id}`).pipe(
      catchError(() => {
        // si falla la verificación, asumimos que NO existe
        return [false];
      }),
    );
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Error inesperado, intente nuevamente';

    if (error.status === 0) {
      message = 'No se pudo conectar con el servidor';
    } else if (error.status === 404) {
      message = 'Recurso no encontrado';
    } else if (error.status === 400) {
      message = 'Datos inválidos';
    }

    return throwError(() => new Error(message));
  }
}
