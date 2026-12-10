import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
  newItem: string = '';
  items: string[] = [];

  addItem(): void {
    const trimmed = this.newItem.trim();
    if (trimmed) {
      this.items.push(trimmed);
      this.newItem = '';
    }
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
  }
}