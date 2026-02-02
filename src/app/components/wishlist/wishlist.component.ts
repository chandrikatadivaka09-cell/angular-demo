import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WishlistService } from '../../services/wishlist.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { Observable } from 'rxjs';

@Component({
    selector: 'app-wishlist',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './wishlist.component.html',
    styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent implements OnInit {
    wishlistItems$: Observable<Product[]>;

    constructor(
        private wishlistService: WishlistService,
        private cartService: CartService
    ) {
        this.wishlistItems$ = this.wishlistService.wishlist$;
    }

    ngOnInit(): void { }

    removeFromWishlist(product: Product): void {
        this.wishlistService.toggleWishlist(product);
    }

    moveToCart(product: Product): void {
        this.cartService.addToCart({
            product: product,
            quantity: 1,
            selectedSize: product.availableSizes[0]?.size || 'One Size'
        });
        this.wishlistService.toggleWishlist(product);
    }

    quickAddToCart(product: Product): void {
        this.cartService.addToCart({
            product: product,
            quantity: 1,
            selectedSize: product.availableSizes[0]?.size || 'One Size'
        });
    }
}
