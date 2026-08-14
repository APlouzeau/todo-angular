import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoItem } from '../interfaces/todo-item';
import { TodoItemCard } from '../todo-item/todo-item';
import { InputButtonUnit } from '../input-button-unit/input-button-unit';
import { TodoListService } from '../services/todo-list';

@Component({
  selector: 'app-list-manager',
  imports: [TodoItemCard, CommonModule, InputButtonUnit],
  templateUrl: './list-manager.html',
  styleUrls: ['./list-manager.css'],
})
export class ListManager {
  todoList: TodoItem[];
  constructor(private todoListService: TodoListService) {
    this.todoList = this.todoListService.getTodoList();
  }
  // Remove the redundant constructor

  addItem(title: string): void {
    this.todoListService.addItem({ title });
  }

  removeItem(item: TodoItem): void {
    this.todoListService.deleteItem(item);
  }

  updateItem(item: TodoItem, change: any): void {
    this.todoListService.updateItem(item, change);
  }
}
