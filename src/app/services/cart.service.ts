import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, CartSummary } from '../models/cart-item.model';
import { NotificationService } from './notification.service';

const TAX_RATE = 0.1; // 10% tax

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: CartItem[] = this.loadCartFromStorage();
  private cartSubject = new BehaviorSubject<CartItem[]>(this.cartItems);
  private summarySubject = new BehaviorSubject<CartSummary>(this.calculateSummary());

  cart$ = this.cartSubject.asObservable();
  summary$ = this.summarySubject.asObservable();

  constructor(private notificationService: NotificationService) { }

  addToCart(item: CartItem): void {
    const existingItem = this.cartItems.find(
      ci => ci.product.id === item.product.id && ci.selectedSize === item.selectedSize
    );

    if (existingItem) {
      existingItem.quantity += item.quantity;
    } else {
      this.cartItems.push(item);
    }

    this.notificationService.addNotification({
      title: 'Item Added to Cart',
      message: `${item.product.name} (Size: ${item.selectedSize}) has been added to your shopping bag.`,
      type: 'success'
    });

    this.updateCart();
  }

  updateQuantity(productId: string, size: string, quantity: number): void {
    const item = this.cartItems.find(
      ci => ci.product.id === productId && ci.selectedSize === size
    );

    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId, size);
      } else {
        item.quantity = quantity;
        this.updateCart();
      }
    }
  }

  removeFromCart(productId: string, size: string): void {
    this.cartItems = this.cartItems.filter(
      item => !(item.product.id === productId && item.selectedSize === size)
    );
    this.updateCart();
  }

  getCart(): CartItem[] {
    return this.cartItems;
  }

  clearCart(): void {
    this.cartItems = [];
    this.updateCart();
  }

  private updateCart(): void {
    this.cartSubject.next(this.cartItems);
    this.summarySubject.next(this.calculateSummary());
    this.saveCartToStorage();
  }

  private calculateSummary(): CartSummary {
    const subtotal = this.cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    const itemCount = this.cartItems.reduce((sum, item) => sum + item.quantity, 0);

    return { subtotal, tax, total, itemCount };
  }

  private saveCartToStorage(): void {
    localStorage.setItem('cartItems', JSON.stringify(this.cartItems));
  }

  private loadCartFromStorage(): CartItem[] {
    const items = localStorage.getItem('cartItems');
    return items ? JSON.parse(items) : [];
  }
}
