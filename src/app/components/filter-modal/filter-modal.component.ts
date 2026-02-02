import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterOptions {
  minPrice: number;
  maxPrice: number;
  categories: string[];
  subCategories?: string[]; // Added sub-categories support
  minRating: number;
}

@Component({
  selector: 'app-filter-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './filter-modal.component.html',
  styleUrls: ['./filter-modal.component.css']
})
export class FilterModalComponent {
  @Input() isOpen: boolean = false;
  @Output() close = new EventEmitter<void>();
  @Output() applyFilters = new EventEmitter<FilterOptions>();

  minPrice: number = 0;
  maxPrice: number = 50000;
  minRating: number = 0;
  selectedCategories: string[] = [];
  categories = ['Men', 'Women', 'Electronics', 'Jewelry'];

  onCategoryChange(category: string, event: any): void {
    if (event.target.checked) {
      if (!this.selectedCategories.includes(category)) {
        this.selectedCategories.push(category);
      }
    } else {
      this.selectedCategories = this.selectedCategories.filter(c => c !== category);
    }
  }

  apply(): void {
    this.applyFilters.emit({
      minPrice: this.minPrice,
      maxPrice: this.maxPrice,
      categories: this.selectedCategories,
      minRating: this.minRating
    });
    this.closeModal();
  }

  reset(): void {
    this.minPrice = 0;
    this.maxPrice = 50000;
    this.minRating = 0;
    this.selectedCategories = [];
  }

  closeModal(): void {
    this.close.emit();
  }
}
