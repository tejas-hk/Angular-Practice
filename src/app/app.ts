import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
// interface User{
//   name:string;
//   age:number;
// }
@Component({
  imports: [RouterOutlet , CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  count = signal(2);
  name=signal('Tejas H K');
  price=signal(5);
  doubleCount = computed(() => this.count() * 2);
  total=computed(() => this.count() * this.price());
  constructor() {
    effect(() => {
      console.log(`Double Count is ${this.doubleCount()}`);
    });
  }
  updatecount() {
    this.count.set(this.count() + 1);
  }
  updateprice() {
    this.price.set(this.price() + 1);
  }
}
