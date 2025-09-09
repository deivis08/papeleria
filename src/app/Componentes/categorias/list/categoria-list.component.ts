import { Component , OnInit, ViewChild } from '@angular/core';
import { Categoria } from '../../../Modelo/Categorias';
import { CategoriaService } from '../../../Service/categoria.service';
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
    MatFormFieldModule
  ],
  templateUrl: './categoria-list.component.html',
  styleUrl: './categoria-list.component.scss'
})

export class CategoriaListComponent implements OnInit {

  categorias: Categoria[] = [];
  displayedColumns: string[] = ['id', 'nombre', 'descripcion', 'acciones'];
  dataSource!: MatTableDataSource<Categoria>;


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private categoriaService: CategoriaService, private router: Router ,private snackBar: MatSnackBar, private dialog: MatDialog) { }



  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriaService.getCategorias().subscribe((data: Categoria[]) => {
      this.categorias = data;
      this.dataSource = new MatTableDataSource(this.categorias);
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

  Nuevo() {
    this.router.navigate(["cat_add"]);
  }

  Editar(id: number) {
    this.router.navigate(["editar_cat", id]);
  }

  Eliminar(id: number) {
  const dialogRef = this.dialog.open(ConfirmDialogComponent, {
    width: '350px',
    data: {
      title: 'Confirmar eliminación',
      message: '¿Seguro que deseas eliminar esta categoría?'
    }
  });

  dialogRef.afterClosed().subscribe(result => {
    if (result) { // Si el usuario confirma
      this.categoriaService.deleteCategoria(id).subscribe(
        () => {
          this.categorias = this.categorias.filter(c => c.id !== id);
          this.dataSource.data = this.categorias;

          this.snackBar.open('Categoría eliminada correctamente.', 'Cerrar', {
            duration: 3000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        },
        error => {
          console.error('Error al eliminar:', error);

          this.snackBar.open('No se pudo eliminar la categoría. Está siendo usada en un producto.', 'Cerrar', {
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
