import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// interface User{
//   name:string;
//   age:number;
// }
@Component({
  imports: [RouterOutlet , CommonModule , FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  userName = "Tejas H K";
  name = signal("Tejas H K");

  user=signal<{name:string,age:number}>({name:"Tejas H K",age:22});

  updateName(value:string){
    this.user.update((user)=>({ ...user , name:value}));
  }
  updateAge(){
    this.user.update((user)=>({ ...user , age:user.age+1}));
  }
}