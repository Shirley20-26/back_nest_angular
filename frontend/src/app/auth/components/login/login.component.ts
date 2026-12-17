import { Component, inject } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { mensajeError } from '../../utils/mensaje-error';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  standalone: false,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  cargando = false;
  error = '';
  // Se muestra cuando el usuario llega desde la pantalla de registro
  registrado = this.route.snapshot.queryParamMap.get('registrado') === '1';

  // Mismas reglas que LoginAuthDto del backend: email válido y password de 6 a 25 caracteres
  form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(25)]],
  });

  get email() {
    return this.form.controls.email;
  }

  get password() {
    return this.form.controls.password;
  }

  ingresar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.cargando = true;
    this.error = '';

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.router.navigate(['/admin/perfil']);
      },
      error: (err: unknown) => {
        this.cargando = false;
        this.error = mensajeError(err);
      },
    });
  }
}
