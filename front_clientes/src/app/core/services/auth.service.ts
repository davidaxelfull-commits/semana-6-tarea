import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { variables_ambiente } from '../../../environments/environment.developer';

export interface LoginResponse {
  token: string;
  username: string;
}

export interface ValidateResponse {
  isValid: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly apiUrl = variables_ambiente.apiBaseUrl + '/api/auth';

  constructor(private readonly http: HttpClient) {}

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(this.apiUrl + '/login', { username, password })
      .pipe(
        tap((respuesta) => {
          localStorage.setItem('token', respuesta.token);
          localStorage.setItem('username', respuesta.username);
        })
      );
  }

  validarSesionBackend(): Observable<ValidateResponse> {
    const token = localStorage.getItem('token') ?? '';
    return this.http.post<ValidateResponse>(this.apiUrl + '/validate', { token });
  }

  obtenerUsername(): string {
    return localStorage.getItem('username') ?? '';
  }

  limpiarSesion(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  }
}
