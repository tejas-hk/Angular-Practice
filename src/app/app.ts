import { Component, signal , computed , effect} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterOutlet , CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  count = signal(0);
  isLoggedIn = signal(false);
  items=signal<string[]>([
    "Angular",
    "React",
    "Vue"
  ]);
  addItem(){
  this.items.update((items) => [...items, 'Svelte']);
  }
  role=signal<'admin' | 'user'>('user');
  features=signal<string[]>(['Dashboard', 'Settings']);
  makeAdmin(){
    this.role.set('admin');
    this.features.set(['Dashboard', 'Settings', 'Admin Panel','User Management']);
  }
  makeUser(){
    this.role.set('user');
    this.features.set(['Dashboard', 'Settings']);
  }
}
