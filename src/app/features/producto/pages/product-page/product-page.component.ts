import { Component } from '@angular/core';
import { Product } from '../../modelo/model';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.css'],
  standalone: false
})
export class ProductPageComponent {
  selectedProduct: Product | null = null;

  onEditProduct(product: Product): void {
    this.selectedProduct = { ...product };
  }

  onFormCleared(): void {
    this.selectedProduct = null;
  }
}