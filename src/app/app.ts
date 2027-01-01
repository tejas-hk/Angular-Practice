import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Child } from './child/child';

@Component({
  imports: [RouterOutlet , CommonModule , Child],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  userName:string="Tejas";
  message:string="";
  
  onMessage(msg:string){
    this.message=msg;
  } 
}
