import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Producto } from '../Modelo/Productos';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

    constructor (private http:HttpClient){}

    url ='http://localhost:8080/api/productos';

    getProductos(){
        return this.http.get<Producto[]>(this.url);
      }

    deleteProducto(id: number) {
      return this.http.delete<Producto>(this.url+ '/delete/'+id);
      }

    createProducto(producto:Producto){
        return this.http.post<Producto>(this.url,producto);
        }

     getProductoById(id: number): Observable<Producto> {
        return this.http.get<Producto>(`${this.url}/${id}`);
      }

      updateProducto(producto:Producto):Observable<any>{
          return this.http.put<Producto>(this.url,producto);
        }

}
