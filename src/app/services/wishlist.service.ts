import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
    providedIn: 'root'
})
export class WishlistService {
    private wishlistItems: Product[] = [];
    private wishlistSubject = new BehaviorSubject<Product[]>([]);

    wishlist$ = this.wishlistSubject.asObservable();

    constructor() {
        this.loadWishlist();
    }

    private loadWishlist(): void {
        const saved = localStorage.getItem('wishlist');
        if (saved) {
            this.wishlistItems = JSON.parse(saved);
            this.wishlistSubject.next(this.wishlistItems);
        }
    }

    private saveWishlist(): void {
        localStorage.setItem('wishlist', JSON.stringify(this.wishlistItems));
        this.wishlistSubject.next(this.wishlistItems);
    }

    toggleWishlist(product: Product): void {
        const index = this.wishlistItems.findIndex(p => p.id === product.id);
        if (index > -1) {
            this.wishlistItems.splice(index, 1);
        } else {
            this.wishlistItems.push(product);
        }
        this.saveWishlist();
    }

    isInWishlist(productId: string): boolean {
        return this.wishlistItems.some(p => p.id === productId);
    }

    removeFromWishlist(productId: string): void {
        this.wishlistItems = this.wishlistItems.filter(p => p.id !== productId);
        this.saveWishlist();
    }

    getWishlistCount(): Observable<number> {
        return new Observable<number>(observer => {
            this.wishlist$.subscribe(items => observer.next(items.length));
        });
    }

    clearWishlist(): void {
        this.wishlistItems = [];
        this.saveWishlist();
        localStorage.removeItem('wishlist');
    }
}
