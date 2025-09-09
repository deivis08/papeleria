import { Component ,OnInit} from '@angular/core';
import { CategoriaService } from '../../../Service/categoria.service';
import {Categoria } from '../../../Modelo/Categorias';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-edit',
  imports: [CommonModule,FormsModule],
  templateUrl: './categoria-edit.component.html',
  styleUrl: './categoria-edit.component.scss'
})
export class CategoriaEditComponent implements OnInit {

   categoria: Categoria = new Categoria();
   id: number = 0;

  constructor(private router: ActivatedRoute ,private Router:Router, private service: CategoriaService,private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.id = +this.router.snapshot.paramMap.get('id')!;
     this.service.getCategoriaById(this.id).subscribe(data => {
      this.categoria = data;}
    );
  }


  Editar(){
    this.service.updateCategoria(this.categoria).subscribe(response => {

      this.categoria = response.categoria;

      this.snackBar.open(response.mensaje, 'Cerrar', {
            duration: 3000,
            panelClass: ['snackbar-success'],
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
         this.Router.navigate(['categorias']);
    },
    error => {
      alert("Ocurrió un error: " + error.error.mensaje);
    }
    );
  }

}
