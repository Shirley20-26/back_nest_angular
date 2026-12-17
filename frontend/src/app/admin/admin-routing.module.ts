import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PerfilComponent } from './components/perfil/perfil.component';
import { ClienteComponent } from './components/cliente/cliente.component';

const routes: Routes = [
  { path: '', redirectTo: 'perfil', pathMatch: 'full' },
  { path: 'perfil', component: PerfilComponent },
  { path: 'cliente', component: ClienteComponent },
  {
    path: 'inventario',
    loadChildren: () => import('./inventario/inventario.module').then((m) => m.InventarioModule),
  },
  {
    path: 'pedido',
    loadChildren: () => import('./pedido/pedido.module').then((m) => m.PedidoModule),
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
