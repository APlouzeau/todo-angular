import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class StorageService {
  getData(key: string): any {
    return JSON.parse(localStorage.getItem(key) || 'null');
  }

  setData(key: string, value: any): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  removeData(key: string): void {
    localStorage.removeItem(key);
  }
}
