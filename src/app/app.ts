import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputButtonUnit } from './input-button-unit/input-button-unit';
import { TodoItem } from './todo-item/todo-item';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputButtonUnit, TodoItem],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo-list');
  todoList = [
    { title: 'install NodeJs' },
    { title: 'install Angular CLI' },
    { title: 'create new app' },
    { title: 'serve app' },
    { title: 'develop app' },
    { title: 'deploy app' },
  ];
}
