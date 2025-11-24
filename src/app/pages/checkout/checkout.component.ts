import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html'
})
export class CheckoutComponent {
  submitForm(form: NgForm) {
    if (form.valid) {
      alert('Merci pour votre achat ! (simulé)');
      form.reset();
    }
  }
}
