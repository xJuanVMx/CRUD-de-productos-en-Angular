import { Component, Output, EventEmitter } from '@angular/core';
import { ProductService } from '../../services/service.ts.service';
import { Product } from '../../modelo/model';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  standalone: false
})
export class ProductListComponent {
  @Output() editProduct = new EventEmitter<Product>();

  constructor(public productService: ProductService) {}

  getProducts(): Product[] {
    return this.productService.getProducts();
  }

  onEdit(product: Product): void {
    this.editProduct.emit(product);
  }

  onDelete(id: number): void {
    this.productService.deleteProduct(id);
  }
}