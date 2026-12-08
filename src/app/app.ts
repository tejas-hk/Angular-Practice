import { Component, signal , computed} from '@angular/core';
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
  count=signal(10);
  num=signal<number>(0);
  name=signal<string>("Tejas");
  isUser=signal<boolean>(true);
  numbers=signal<number[]>([1,2,3,4,5]);
  user=signal<{name:string,age:number}>({name:"Tejas",age:20});
  val=20;
  comp=signal<number>(2);
  firstName=signal<string>("Tejas");
  lastName=signal<string>("G P");
  fullName=computed<string>(()=>this.firstName()+" "+this.lastName());  

  doubleComp=computed<number>(()=>this.comp()*2);
  tripleComp=computed<number>(()=>this.comp()*3);

  total=computed<number>(()=>{
    return this.numbers().reduce((acc,curr)=>acc+curr,0);
  }); 
  //count.update(c=>c+1);
  increment(){
    this.count.update(c=>c+1);  
  }
  decrement(){
    this.count.update(c=>c-1);
    }
    reset(){
      this.count.set(0);
    } 
    update(){
      this.numbers.set([100,200,300,400,500]);  
    }
    add(){
      this.numbers.update(n=>[...n,600]);
    }
    plus(){
      this.comp.update(c=>c+1);
    } 
}