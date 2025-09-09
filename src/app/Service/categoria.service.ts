import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Categoria } from '../Modelo/Categorias';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  constructor (private http:HttpClient){}

  url ='http://localhost:8080/api/categorias';


  getCategorias(){
      return this.http.get<Categoria[]>(this.url);
    }

    createCategoria(categoria:Categoria){
    return this.http.post<Categoria>(this.url,categoria);
    }

  deleteCategoria(id: number) {
  return this.http.delete<Categoria>(this.url+ '/delete/'+id);
  }

 getCategoriaById(id: number): Observable<Categoria> {
    return this.http.get<Categoria>(`${this.url}/${id}`);
  }

  updateCategoria(categoria:Categoria):Observable<any>{
    return this.http.put<Categoria>(this.url,categoria);
  }

}
