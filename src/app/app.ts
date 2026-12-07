import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  value:string="Home";
  categories='';

  updateCategory(value:string){
    this.categories=value.toLowerCase();
  }
  items=['HTML','CSS','Javascript'];
  users=[
  {name: 'John', age: 30},
  {name: 'Jane', age: 25},
  {name: 'Bob', age: 35}
];

fruits=['Apple','Banana','Orange'];
removeFruit(i:number){
  this.fruits.splice(i,1);
}
}