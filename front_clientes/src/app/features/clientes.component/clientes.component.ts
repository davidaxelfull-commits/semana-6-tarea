import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-clientes.component',
  imports: [],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css',
})
export class ClientesComponent implements OnInit {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  estadoSesion = 'Validando sesion...';

  ngOnInit(): void {
    this.username = this.authService.obtenerUsername();

    if (!this.username) {
      this.authService.limpiarSesion();
      this.router.navigate(['/login']);
      return;
    }

    this.authService.validarSesionBackend().subscribe({
      next: (respuesta) => {
        if (!respuesta.isValid) {
          this.cerrarSesion();
          return;
        }

        this.estadoSesion = 'Sesion validada desde el backend';
      },
      error: () => {
        this.cerrarSesion();
      },
    });
  }

  cerrarSesion(): void {
    this.authService.limpiarSesion();
    this.router.navigate(['/login']);
  }
}
