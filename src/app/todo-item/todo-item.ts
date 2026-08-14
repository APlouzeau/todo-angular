import { Component, Input, Output, EventEmitter } from '@angular/core';
import type { TodoItem } from '../interfaces/todo-item';
@Component({
  selector: 'app-todo-item-card',
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.css'],
})
export class TodoItemCard {
  @Input() item!: TodoItem;
  @Output() remove: EventEmitter<TodoItem> = new EventEmitter<TodoItem>();
  @Output() update: EventEmitter<any> = new EventEmitter<any>();

  removeItem(): void {
    this.remove.emit(this.item);
  }

  toggleCompleted(): void {
    this.update.emit({
      item: this.item,
      change: { completed: !this.item.completed },
    });
  }
}
