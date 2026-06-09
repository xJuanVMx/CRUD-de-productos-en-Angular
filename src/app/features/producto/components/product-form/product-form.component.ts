import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { ProductService } from '../../services/service.ts.service';
import { Product } from '../../modelo/model';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css'],
  standalone: false
})
export class ProductFormComponent implements OnChanges {
  @Input() selectedProduct: Product | null = null;
  @Output() formCleared = new EventEmitter<void>();

  nombre: string = '';
  precio: number | null = null;
  editingId: number | null = null;

  constructor(private productService: ProductService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedProduct'] && this.selectedProduct) {
      this.nombre = this.selectedProduct.nombre;
      this.precio = this.selectedProduct.precio;
      this.editingId = this.selectedProduct.id;
    }
  }

  isFormValid(): boolean {
    return (
      this.nombre.trim().length > 0 &&
      this.precio !== null &&
      this.precio > 0
    );
  }

  onSubmit(): void {
    if (!this.isFormValid()) return;

    if (this.editingId !== null) {
      this.productService.updateProduct(this.editingId, this.nombre.trim(), this.precio!);
    } else {
      this.productService.addProduct(this.nombre.trim(), this.precio!);
    }

    this.clearForm();
  }

  clearForm(): void {
    this.nombre = '';
    this.precio = null;
    this.editingId = null;
    this.formCleared.emit();
  }
}