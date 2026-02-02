import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-quantity',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './quantity.component.html',
  styleUrls: ['./quantity.component.css']
})
export class QuantityComponent {
  @Input() quantity: number = 1;
  @Input() min: number = 1;
  @Input() max: number = 100;
  @Output() quantityChange = new EventEmitter<number>();

  increment(): void {
    if (this.quantity < this.max) {
      this.quantity++;
      this.quantityChange.emit(this.quantity);
    }
  }

  decrement(): void {
    if (this.quantity > this.min) {
      this.quantity--;
      this.quantityChange.emit(this.quantity);
    }
  }

  onInputChange(value: number): void {
    if (value >= this.min && value <= this.max) {
      this.quantity = value;
      this.quantityChange.emit(this.quantity);
    }
  }
}
