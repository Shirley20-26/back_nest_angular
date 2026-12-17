import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Perfil } from '../../../auth/services/auth.service';
import { mensajeError } from '../../../auth/utils/mensaje-error';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss',
  standalone: false,
})
export class PerfilComponent implements OnInit, OnDestroy {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  perfil: Perfil | null = null;
  error = '';
  segundos = 0;
  private temporizador?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.auth.perfil().subscribe({
      next: (datos) => {
        this.perfil = datos;
      },
      error: (err: unknown) => {
        this.error = mensajeError(err);
      },
    });

    this.actualizarContador();
    this.temporizador = setInterval(() => this.actualizarContador(), 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.temporizador);
  }

  // El token del backend dura 60 segundos: al vencer se cierra la sesión
  private actualizarContador(): void {
    const expiracion = this.auth.getExpiracion();
    this.segundos = expiracion ? Math.max(0, Math.floor((expiracion - Date.now()) / 1000)) : 0;
    if (this.segundos === 0) {
      this.cerrarSesion();
    }
  }

  cerrarSesion(): void {
    clearInterval(this.temporizador);
    this.auth.logout();
    this.router.navigate(['/auth/login']);
  }
}
