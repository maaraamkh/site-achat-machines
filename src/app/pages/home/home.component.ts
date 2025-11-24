import { Component } from '@angular/core';
import { PRODUCTS, Product } from '../../products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  products: Product[] = PRODUCTS;

  constructor(private router: Router) {}

  viewDetails(id: number) {
    this.router.navigate(['/product', id]);
  }
}
