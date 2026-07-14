import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  DummyJsonProduct,
  DummyJsonProductListResponse,
  Product,
  toProduct,
} from './models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  // Single source of truth for the API base URL. Changing providers again
  // in the future only requires editing this one line.
  private readonly baseUrl = 'https://dummyjson.com/products';

  constructor(private http: HttpClient) {}

  /**
   * Fetches all products.
   * DummyJSON's list endpoint wraps results as { products, total, skip, limit },
   * unlike the previous API which returned a bare array — that difference is
   * absorbed here via `map`, so callers still just get Product[].
   */
  getAllProducts(): Observable<Product[]> {
    return this.http
      .get<DummyJsonProductListResponse>(this.baseUrl)
      .pipe(map((res) => res.products.map(toProduct)));
  }

  /** Fetches a single product's details by id. */
  getProductDetails(id: number | string): Observable<Product> {
    return this.http
      .get<DummyJsonProduct>(`${this.baseUrl}/${id}`)
      .pipe(map(toProduct));
  }
}
