import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoItem } from '../interfaces/todo-item';
import { TodoItemCard } from '../todo-item/todo-item';
import { InputButtonUnit } from '../input-button-unit/input-button-unit';

@Component({
  selector: 'app-list-manager',
  imports: [TodoItemCard, CommonModule, InputButtonUnit],
  templateUrl: './list-manager.html',
  styleUrls: ['./list-manager.css'],
})
export class ListManager {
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
