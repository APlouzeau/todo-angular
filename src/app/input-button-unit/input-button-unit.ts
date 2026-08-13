import { Component } from '@angular/core';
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

  changeTitle(inputElementReference: any): void {
    this.title = inputElementReference.value;
  }

  getInputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }
}
