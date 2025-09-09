export class Producto {
  id: number = 0;
  nombre: string = '';
  sku: string = '';
  precio: number = 0.00;
  stock: number = 0;
  categoriaId: number = 0;
  activo: boolean = true;
  created_at?: Date;
  updated_at?: Date;
}
