import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  submitForm(form: NgForm) {
    if (form.valid) {
      alert('Message envoyé ! (simulé)');
      form.reset();
    }
  }
}
