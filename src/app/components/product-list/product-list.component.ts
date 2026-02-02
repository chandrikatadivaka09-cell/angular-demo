import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { CartItem } from '../../models/cart-item.model';
import { QuantityComponent } from '../quantity/quantity.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, QuantityComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  product: Product | null = null;
  selectedSize: string | null = null;
  quantity: number = 1;
  addedToCart: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.product = this.productService.getProductById(id) || null;
      }
    });
  }

  selectSize(size: string): void {
    this.selectedSize = size;
  }

  isSizeAvailable(size: string): boolean {
    if (!this.product) return false;
    const sizeInfo = this.product.availableSizes.find(s => s.size === size);
    return sizeInfo ? sizeInfo.available : false;
  }

  onQuantityChange(newQuantity: number): void {
    this.quantity = newQuantity;
  }

  addToCart(): void {
    if (!this.product || !this.selectedSize) {
      alert('Please select a size');
      return;
    }

    const cartItem: CartItem = {
      product: this.product,
      quantity: this.quantity,
      selectedSize: this.selectedSize as 'S' | 'M' | 'L' | 'XL'
    };

    this.cartService.addToCart(cartItem);
    this.addedToCart = true;

    setTimeout(() => {
      this.addedToCart = false;
    }, 2000);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }
}
