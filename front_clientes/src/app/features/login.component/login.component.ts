import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  password = '';
  error = '';
  cargando = false;

  iniciarSesion(): void {
    this.error = '';
    this.cargando = true;

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.cargando = false;
        this.router.navigate(['/']);
      },
      error: (respuesta) => {
        this.cargando = false;
        this.error = respuesta?.error?.message ?? 'No se pudo iniciar sesion';
      },
    });
  }
}
