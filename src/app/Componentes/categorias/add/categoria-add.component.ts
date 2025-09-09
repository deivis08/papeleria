import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../../../Service/categoria.service';
import {Categoria } from '../../../Modelo/Categorias';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';


import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add',
  imports: [CommonModule,FormsModule],
  templateUrl: './categoria-add.component.html',
  styleUrl: './categoria-add.component.scss'
})
export class CategoriaAddComponent {

  categoria: Categoria = new Categoria();

  constructor(private router: Router, private service: CategoriaService,private snackBar: MatSnackBar) {}

  Guardar() {
    this.service.createCategoria(this.categoria).subscribe({
      next: () => {
        this.snackBar.open('Registrado Correctamente.', 'Cerrar', {
            duration: 3000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        this.router.navigate(['categorias']);
      },
      error: (err) => {
        this.snackBar.open('No se pudo agregar verifica que ese nombre no exista.', 'Cerrar', {
            duration: 4000,
            panelClass: ['snackbar-error'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
      }
    });
  }

}
