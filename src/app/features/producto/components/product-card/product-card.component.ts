import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../../modelo/model';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css'],
  standalone: false
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() deleteProduct = new EventEmitter<number>();
  @Output() editProduct = new EventEmitter<Product>();

  onDelete(): void {
    this.deleteProduct.emit(this.product.id);
  }

  onEdit(): void {
    this.editProduct.emit(this.product);
  }
}