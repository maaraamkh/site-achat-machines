import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProductsComponent } from './pages/products/products.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { ContactComponent } from './pages/contact/contact.component';
const routes: Routes = [
   { path: '', component: HomeComponent },               // Accueil
  { path: 'products', component: ProductsComponent },   // Liste des produits
  { path: 'product/:id', component: ProductDetailComponent }, // Détail produit
  { path: 'checkout', component: CheckoutComponent },   // Formulaire d'achat
  { path: 'contact', component: ContactComponent },     // Contact
  { path: '**', redirectTo: '' } 
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
