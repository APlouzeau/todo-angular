import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InputButtonUnit } from './input-button-unit/input-button-unit';
import { TodoItemCard } from './todo-item/todo-item';
import type { TodoItem } from './interfaces/todo-item';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, InputButtonUnit, TodoItemCard],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('todo-list');
  todoList: TodoItem[] = [
    { title: '' },
    { title: 'install Angular CLI' },
    { title: 'create new app' },
    { title: 'serve app' },
    { title: 'develop app' },
    { title: 'deploy app' },
  ];

  addItem(title: string): void {
    this.todoList.push({ title: title });
  }
}
