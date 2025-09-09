import { Component,OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoService } from '../../../Service/producto.service';
import {Producto } from '../../../Modelo/Productos';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Categoria } from '../../../Modelo/Categorias';
import { CategoriaService } from '../../../Service/categoria.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-edit',
  imports: [CommonModule,FormsModule],
  templateUrl: './producto-edit.component.html',
  styleUrl: './producto-edit.component.scss'
})
export class ProductoEditComponent implements OnInit {

  producto: Producto= new Producto();
  categorias: Categoria[] = [];
  id: number = 0;

  constructor(private route: ActivatedRoute, private router: Router, private service: ProductoService,private snackBar: MatSnackBar,private serviceCategoria: CategoriaService) {}


  ngOnInit(): void {
    this.id = +this.route.snapshot.paramMap.get('id')!;
     this.service.getProductoById(this.id).subscribe(data => {
      this.producto = data;}
    );
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.serviceCategoria.getCategorias().subscribe(
      (data: Categoria[]) => {
        this.categorias = data;
      },
      error => {
        console.error('Error al cargar categorías', error);
      }
    );
  }

  Editar(){
    this.service.updateProducto(this.producto).subscribe(response => {

      this.producto = response.producto;

      this.snackBar.open(response.mensaje, 'Cerrar', {
            duration: 3000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
         this.router.navigate(['productos']);
    },
    error => {
      alert("Ocurrió un error: " + error.error.mensaje);
    }
    );
  }
}
