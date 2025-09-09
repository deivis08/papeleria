import { Component, OnInit, ViewChild } from '@angular/core';
import { Producto } from '../../../Modelo/Productos';
import { ProductoService } from '../../../Service/producto.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-listar',
  imports: [CommonModule,
     MatTableModule,
    MatPaginatorModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule],
  templateUrl: './producto-list.component.html',
  styleUrl: './producto-list.component.scss'
})
export class ProductoListComponent {

  producto: Producto[] = [];
  displayedColumns: string[] = ['id', 'nombre', 'sku', 'precio','stock','categoriaId', "acciones"];
  dataSource!: MatTableDataSource<Producto>;


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private productoService: ProductoService, private router: Router ,private snackBar: MatSnackBar, private dialog: MatDialog) { }

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.productoService.getProductos().subscribe((data: Producto[]) => {
      this.producto = data;
      this.dataSource = new MatTableDataSource(this.producto);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  Nuevo(){
    this.router.navigate(["nuevo_producto"]);
  }

   Editar(id: number) {
    this.router.navigate(["editar_producto/",id]);
   }

  Eliminar(id: number) {
  const dialogRef = this.dialog.open(ConfirmDialogComponent, {
    width: '350px',
    data: {
      title: 'Confirmar eliminación',
      message: '¿Seguro que deseas eliminar este Producto?'
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) { // Si el usuario confirma
      this.productoService.deleteProducto(id).subscribe(
        () => {
          this.producto = this.producto.filter(c => c.id !== id);
          this.dataSource.data = this.producto;

          this.snackBar.open('Producto eliminada correctamente.', 'Cerrar', {
            duration: 3000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        },
        error => {
          console.error('Error al eliminar:', error);

          this.snackBar.open('No se pudo eliminar el producto.', 'Cerrar', {
            duration: 4000,
            panelClass: ['snackbar-error'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
      );
    }
  });

}


}
