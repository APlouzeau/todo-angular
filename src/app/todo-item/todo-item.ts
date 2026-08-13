import { Component, Input } from '@angular/core';
import type { TodoItem } from '../interfaces/todo-item';
@Component({
  selector: 'app-todo-item-card',
  imports: [],
  templateUrl: './todo-item.html',
  styleUrls: ['./todo-item.css'],
})
export class TodoItemCard {
  @Input() item!: TodoItem;
}
