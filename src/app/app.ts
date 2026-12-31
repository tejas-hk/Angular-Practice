import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// interface User{
//   name:string;
//   age:number;
// }
@Component({
  imports: [RouterOutlet , CommonModule ,],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  newTodo=signal('');
  todos=signal<{text:string ; done:boolean}[]>([]);
  addTodo(){
    const text = this.newTodo().trim();
    if(text == '') return;
    this.todos.update((todos) => [...todos, { text, done: false }]);
    this.newTodo.set('');
  }


    toggleTodo(index:number){
      this.todos.update( todos => 
        todos.map((todo,i)=>
        i=== index ? {...todo, done: !todo.done} : todo)
      );
  }
  deleteTodo(index:number){
    this.todos.update( todos => todos.filter((_, i) => i !== index));
  }
}