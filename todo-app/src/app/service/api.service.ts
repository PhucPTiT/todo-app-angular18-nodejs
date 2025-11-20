import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl =
    environment.BASE_URL || 'https://freeapi.miniprojectideas.com/api/JWT/';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    let headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });

    // Thêm token nếu có (ví dụ từ localStorage)
    const token = localStorage.getItem('token');
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    return headers;
  }

  private buildUrl(endpoint: string): string {
    return `${this.baseUrl}${endpoint}`;
  }

  get<T>(endpoint: string, params?: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    const httpParams = params
      ? new HttpParams({ fromObject: params })
      : undefined;
    return this.http.get<T>(url, {
      headers: this.getHeaders(),
      params: httpParams,
    });
  }

  post<T>(endpoint: string, body: any, params?: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    const httpParams = params
      ? new HttpParams({ fromObject: params })
      : undefined;
    return this.http.post<T>(url, body, {
      headers: this.getHeaders(),
      params: httpParams,
    });
  }

  put<T>(endpoint: string, body: any, params?: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    const httpParams = params
      ? new HttpParams({ fromObject: params })
      : undefined;
    return this.http.put<T>(url, body, {
      headers: this.getHeaders(),
      params: httpParams,
    });
  }

  delete<T>(endpoint: string, params?: any): Observable<T> {
    const url = this.buildUrl(endpoint);
    const httpParams = params
      ? new HttpParams({ fromObject: params })
      : undefined;
    return this.http.delete<T>(url, {
      headers: this.getHeaders(),
      params: httpParams,
    });
  }
}
