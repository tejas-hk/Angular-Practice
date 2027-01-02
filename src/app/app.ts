import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Button } from './button/button';

@Component({
  imports: [CommonModule,Button],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  saveData() {
    console.log('Data saved!');
  }
  message="";
  onSave(msg:string){
    this.message=msg;
    console.log(msg); 
  }
}