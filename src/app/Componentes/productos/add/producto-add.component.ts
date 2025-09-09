import { Component,OnInit  } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../Service/producto.service';
import {Producto } from '../../../Modelo/Productos';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Categoria } from '../../../Modelo/Categorias';
import { CategoriaService } from '../../../Service/categoria.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add',
  imports: [CommonModule,FormsModule],
  templateUrl: './producto-add.component.html',
  styleUrl: './producto-add.component.scss'
})
export class ProductoAddComponent implements OnInit {

  producto: Producto= new Producto();
  categorias: Categoria[] = [];

  constructor(private router: Router, private service: ProductoService,private snackBar: MatSnackBar,private serviceCategoria: CategoriaService) {}


  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.serviceCategoria.getCategorias().subscribe(
      (data: Categoria[]) => {
        this.categorias = data;
        if (this.categorias.length > 0) {
          this.producto.categoriaId = this.categorias[0].id;
        }
      },
      error => {
        console.error('Error al cargar categorías', error);
      }
    );
  }


  Guardar() {
    this.service.createProducto(this.producto).subscribe({
      next: () => {
        this.snackBar.open('Registrado Correctamente.', 'Cerrar', {
            duration: 3000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        this.router.navigate(['productos']);
      },
      error: (err) => {
        this.snackBar.open('No se pudo agregar.', 'Cerrar', {
            duration: 4000,
            panelClass: ['snackbar-error'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
      }
    });
  }

}
