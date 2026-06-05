import { Injectable } from '@angular/core';
import { Product } from '../modelo/model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [];
  private nextId: number = 1;

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(nombre: string, precio: number): void {
    const newProduct: Product = {
      id: this.nextId++,
      nombre,
      precio
    };
    this.products.push(newProduct);
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }

  updateProduct(id: number, nombre: string, precio: number): void {
    const product = this.products.find(p => p.id === id);
    if (product) {
      product.nombre = nombre;
      product.precio = precio;
    }
  }
}