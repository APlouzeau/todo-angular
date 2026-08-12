import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputButtonUnit } from './input-button-unit/input-button-unit';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputButtonUnit],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo-list');
}
