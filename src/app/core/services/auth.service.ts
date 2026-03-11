import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ApiService } from './api.service';
import {
  User,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ApiResponse,
} from '../models';

/**
 * CORE — AuthService
 * Maneja la autenticación del usuario, el token JWT y el estado de sesión.
 *
 * Patrón Observable con BehaviorSubject:
 * - BehaviorSubject mantiene el último valor emitido (el usuario actual)
 * - Cualquier componente puede suscribirse a currentUser$ para reaccionar
 *   automáticamente cuando el usuario inicia o cierra sesión
 *
 * Persistencia:
 * - El token JWT se guarda en localStorage para sobrevivir recargas
 * - Al iniciar la app, se intenta recuperar la sesión previa
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  // Claves de localStorage
  private readonly TOKEN_KEY = 'cat_api_token';
  private readonly USER_KEY  = 'cat_api_user';

  /**
   * BehaviorSubject: emite el usuario actual (o null si no hay sesión).
   * Privado — el exterior solo accede al Observable (currentUser$).
   */
  private currentUserSubject = new BehaviorSubject<User | null>(
    this.getUserFromStorage(),
  );

  /**
   * Observable público que los componentes pueden suscribir.
   * Emite cada vez que el usuario inicia o cierra sesión.
   */
  currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor(
    private readonly apiService: ApiService,
    private readonly router: Router,
  ) {}

  /**
   * Retorna el usuario actualmente autenticado (snapshot, no observable).
   * Útil cuando solo necesitas el valor en un momento puntual.
   */
  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  /**
   * Retorna true si hay un usuario autenticado con token válido.
   * Usado por AuthGuard para proteger rutas.
   */
  get isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * Obtiene el token JWT del localStorage.
   */
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  /**
   * Inicia sesión: llama al backend, guarda token y usuario, emite el nuevo estado.
   */
  login(credentials: LoginRequest): Observable<ApiResponse<LoginResponse>> {
    return this.apiService
      .post<ApiResponse<LoginResponse>>('/users/login', credentials)
      .pipe(
        tap((response) => {
          // Guardar token y usuario en localStorage
          localStorage.setItem(this.TOKEN_KEY, response.data.token);
          localStorage.setItem(this.USER_KEY, JSON.stringify(response.data.user));
          // Emitir el nuevo usuario a todos los suscriptores
          this.currentUserSubject.next(response.data.user);
        }),
      );
  }

  /**
   * Registra un nuevo usuario.
   */
  register(data: RegisterRequest): Observable<ApiResponse<User>> {
    return this.apiService.post<ApiResponse<User>>('/users/register', data);
  }

  /**
   * Cierra la sesión: limpia el storage y redirige al login.
   */
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['/auth/login']);
  }

  /**
   * Recupera el usuario desde localStorage al iniciar la app.
   * Retorna null si no hay sesión guardada.
   */
  private getUserFromStorage(): User | null {
    try {
      const userJson = localStorage.getItem(this.USER_KEY);
      return userJson ? JSON.parse(userJson) : null;
    } catch {
      return null;
    }
  }
}
