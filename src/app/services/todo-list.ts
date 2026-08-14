import { Injectable } from '@angular/core';
import { TodoItem } from '../interfaces/todo-item';
import { StorageService } from './storage';

const todoListStorageKey = 'Todo_List';

const defaultTodoList: TodoItem[] = [
  { id: '1', title: 'install NodeJS' },
  { id: '2', title: 'install Angular CLI' },
  { id: '3', title: 'create new app' },
  { id: '4', title: 'serve app' },
  { id: '5', title: 'develop app' },
  { id: '6', title: 'deploy app' },
];

@Injectable({
  providedIn: 'root',
})
export class TodoListService {
  todoList: TodoItem[];

  constructor(private storageService: StorageService) {
    this.todoList = this.storageService.getData(todoListStorageKey) || defaultTodoList;
  }

  private saveList() {
    this.storageService.setData(todoListStorageKey, this.todoList);
  }

  addItem(item: Omit<TodoItem, 'id'>): void {
    const newItem = { ...item, id: this.generateId() };
    this.todoList = [...this.todoList, newItem];
    this.saveList();
  }

  deleteItem(item: TodoItem): void {
    this.todoList = this.todoList.filter((t) => t !== item);
    this.saveList();
  }

  updateItem(item: TodoItem, change: any): void {
    const index = this.todoList.indexOf(item);
    this.todoList[index] = { ...item, ...change };
    this.saveList();
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }

  getTodoList(): TodoItem[] {
    return this.todoList;
  }
}
