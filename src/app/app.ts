import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Card } from './card/card';

@Component({
  imports: [CommonModule,Card],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
}