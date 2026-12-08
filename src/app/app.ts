import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
// interface User{
//   name:string;
//   age:number;
// }
@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  count = signal(0);
  isDark=signal(false);
  message=signal('');

  // constructor() { 
  //   effect(() => {
  //     if(this.isDark()){
  //       document.body.style.backgroundColor = 'black';
  //       document.body.style.color = 'white';
  //       console.log('dark mode enabled');
  //     }
  //     else{
  //       document.body.style.backgroundColor = 'white';
  //       document.body.style.color = 'black';
  //       console.log('dark mode disabled');  
  //     }
  //   });
  // }
  toggle(){
    this.isDark.update(value => !value);
  }
  increment() {
    this.count.update(value => value + 1);
  }

  constructor() {
    effect(() => {  
      if(this.message()){
        setTimeout(() => {
          this.message.set('');
        } ,1000);
      }});
    }
    showMessage() {  
      this.message.set('Hello World!');
    }

}