import { Component } from '@angular/core';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [],
  template: `
    <section class="tarjeta">
      <h1>Nosotros</h1>
      <p>Proyecto de Programación Visual: NestJS + PostgreSQL en el backend y Angular 17 en el frontend.</p>
    </section>
  `,
  styles: `
    p {
      line-height: 1.6;
    }
  `,
})
export class NosotrosComponent {}
