import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListManager } from './list-manager/list-manager';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ListManager],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('todo-list');
}
