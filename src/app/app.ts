import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PipeShortNamePipe } from './pipe/pipe-short-name-pipe';
import { PipeConvertPipe } from './pipe/pipe-convert-pipe';
// interface User{
//   name:string;
//   age:number;
// }
@Component({
  imports: [RouterOutlet , PipeShortNamePipe , CommonModule , PipeConvertPipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  lname="tejas";
  uname="TEJAS";
  today = new Date();
  amount=2500;
  fullName="Tejas GP"; 
  usd=10;
  usdtoinr=82.5;
}