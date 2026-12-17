import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
}

export interface LoginResponse {
  access_token: string;
}

export interface Perfil {
  email: string;
  id: number;
}

const TOKEN_KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly api = environment.apiUrl;

  // true si hay una sesión con token vigente (la usa el menú)
  readonly logueado = signal<boolean>(this.isLoggedIn());

  // POST /auth/login -> guarda el token que devuelve el backend
  login(datos: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/auth/login`, datos).pipe(
      tap((respuesta) => {
        localStorage.setItem(TOKEN_KEY, respuesta.access_token);
        this.logueado.set(true);
      }),
    );
  }

  // POST /auth/register -> crea el usuario en la base de datos
  register(datos: RegisterRequest): Observable<unknown> {
    return this.http.post<unknown>(`${this.api}/auth/register`, datos);
  }

  // GET /auth/profile (ruta protegida con JWT)
  perfil(): Observable<Perfil> {
    return this.http.get<Perfil>(`${this.api}/auth/profile`);
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    this.logueado.set(false);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  // Momento (en milisegundos) en que vence el token; el backend lo emite con 60 segundos
  getExpiracion(): number | null {
    const token = this.getToken();
    if (!token) {
      return null;
    }
    try {
      const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      const datos = JSON.parse(atob(payload)) as { exp?: number };
      return datos.exp ? datos.exp * 1000 : null;
    } catch {
      return null;
    }
  }

  isLoggedIn(): boolean {
    const expiracion = this.getExpiracion();
    return expiracion !== null && expiracion > Date.now();
  }
}
