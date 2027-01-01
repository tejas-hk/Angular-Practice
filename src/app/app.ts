import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Counter } from './core/store/counter';
import { Userstore } from './core/store/user';

@Component({
  imports: [RouterOutlet , CommonModule ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
constructor(public counter: Counter, public userStore: Userstore) {
}
}