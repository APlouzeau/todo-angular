import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input-button-unit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './input-button-unit.html',
  styleUrls: ['./input-button-unit.css'],
})
export class InputButtonUnit {
  title = 'Hello World';
  @Output() submit: EventEmitter<string> = new EventEmitter<string>();

  submitValue(newTitle: string): void {
    this.submit.emit(newTitle);
  }

  getInputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
}
