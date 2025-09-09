import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('papeleriaAngular');
    constructor(  private router:Router) { }

  Categorias(){
    this.router.navigate(["categorias"]);
  }

Productos(){
    this.router.navigate(["productos"]);
  }

}
