import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormField } from './form-field/form-field';

@Component({
  imports: [CommonModule, FormField],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  email='';
  onEmailChange(value:string){
    console.log('parent value:', value);
    this.email=value;
  }
}