import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { ProductListComponent } from './components/product-list/product-list.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { FormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    ProductFormComponent,
    ProductListComponent,
    ProductCardComponent,
    ProductPageComponent
  ],
  imports: [
    FormsModule,
    CommonModule
  ],
  exports: [ProductPageComponent]
})
export class ProductoModule { }
