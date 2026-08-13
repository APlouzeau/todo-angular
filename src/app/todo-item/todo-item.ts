import { Component, Input, Output, EventEmitter } from '@angular/core';
import type { TodoItem } from '../interfaces/todo-item';
@Component({
  selector: 'app-todo-item-card',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.css'],
})
export class TodoItemCard {
  @Input() item!: TodoItem;
  @Output() remove: EventEmitter<TodoItem> = new EventEmitter<TodoItem>();

  removeItem(): void {
    this.remove.emit(this.item);
  }
}
