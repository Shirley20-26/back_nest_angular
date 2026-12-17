import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ProductoComponent } from './components/producto/producto.component';
import { CategoriaComponent } from './components/categoria/categoria.component';

const routes: Routes = [
  { path: '', redirectTo: 'categoria', pathMatch: 'full' },
  { path: 'categoria', component: CategoriaComponent },
  { path: 'producto', component: ProductoComponent },
];

@NgModule({
  declarations: [ProductoComponent, CategoriaComponent],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class InventarioModule {}
