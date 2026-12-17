import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { WebRoutingModule } from './web-routing.module';
import { InicioComponent } from './inicio/inicio.component';
// blog y nosotros son standalone: no se declaran, se importan (ng g c no los agrega al módulo)
import { BlogComponent } from './blog/blog.component';
import { NosotrosComponent } from './nosotros/nosotros.component';

@NgModule({
  declarations: [InicioComponent],
  imports: [CommonModule, RouterModule, WebRoutingModule, BlogComponent, NosotrosComponent],
})
export class WebModule {}
