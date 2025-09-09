import { Routes } from '@angular/router';
import {CategoriaListComponent } from './Componentes/categorias/list/categoria-list.component';
import {CategoriaAddComponent } from './Componentes/categorias/add/categoria-add.component';
import {CategoriaEditComponent } from './Componentes/categorias/edit/categoria-edit.component';
import {ProductoListComponent } from './Componentes/productos/list/producto-list.component';
import {ProductoAddComponent} from './Componentes/productos/add/producto-add.component';
import {ProductoEditComponent } from './Componentes/productos/edit/producto-edit.component';

export const routes: Routes = [
  {path:'categorias', component:CategoriaListComponent},
  {path:'cat_add', component:CategoriaAddComponent},
  {path:'editar_cat/:id', component:CategoriaEditComponent},

  {path:'productos', component:ProductoListComponent},
  {path:'nuevo_producto', component:ProductoAddComponent},
   {path:'editar_producto/:id', component:ProductoEditComponent},
];
