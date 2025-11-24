import { Component } from '@angular/core';
import { PRODUCTS, Product } from '../../products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html'
})
export class ProductsComponent {
  products: Product[] = PRODUCTS;

  constructor(private router: Router) {}

  viewDetails(id: number) {
    this.router.navigate(['/product', id]);
  }
}
