import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { ProductoModule } from './features/producto/producto.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    ProductoModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }