import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder
} from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  // Template-driven form + Signals

  name = signal('');
  email = signal('');

  submitTemplateForm() {
    console.log(`Name : ${this.name()}, Email : ${this.email()}`);
  }

  // Reactive form + Signals

  form: any;

  userSignals = signal({ name: '', email: '' });

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: [''],
      email: ['']
    });

    this.form.valueChanges.subscribe((value: any) => {
      this.userSignals.set(value);
    });
  }

  submitReactiveForm() {
    console.log(`Name : ${this.userSignals().name},
      Email : ${this.userSignals().email}`);
  }
}