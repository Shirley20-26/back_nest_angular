import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ListaPedidoComponent } from './components/lista-pedido/lista-pedido.component';
import { NuevoPedidoComponent } from './components/nuevo-pedido/nuevo-pedido.component';

const routes: Routes = [
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  { path: 'lista', component: ListaPedidoComponent },
  { path: 'nuevo', component: NuevoPedidoComponent },
];

@NgModule({
  declarations: [ListaPedidoComponent, NuevoPedidoComponent],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class PedidoModule {}
