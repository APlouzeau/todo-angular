import { Component } from '@angular/core';

@Component({
  selector: 'app-input-button-unit',
  imports: [],
  templateUrl: './input-button-unit.html',
  styleUrl: './input-button-unit.css',
})
export class InputButtonUnit {
  title = 'Mais euh';
  constructor() {
    console.log('InputButtonUnit constructor');
    this.changetTitle('My first Angular component');
    console.log('InputButtonUnit constructor title : ', this.title);
  }
  changetTitle(newTitle: string): void {
    this.title = newTitle;
    console.log('InputButtonUnit changetTitle title : ', this.title);
  }
}
