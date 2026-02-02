import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { QuantityComponent } from '../quantity/quantity.component';
import { Subscription } from 'rxjs';
import { ReviewService, Review } from '../../services/review.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, QuantityComponent, ReactiveFormsModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product: Product | undefined;
  selectedSize: string | null = null;
  quantity: number = 1;
  currentImageIndex: number = 0;
  addedToCart: boolean = false;
  similarProducts: Product[] = [];
  reviews: Review[] = [];
  reviewForm: FormGroup;
  showReviewForm = false;
  private subscription: Subscription = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService,
    private reviewService: ReviewService,
    private fb: FormBuilder
  ) {
    this.reviewForm = this.fb.group({
      rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      comment: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit(): void {
    this.subscription.add(
      this.route.params.subscribe(params => {
        const id = params['id'];
        if (id) {
          this.loadProduct(id);
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  loadProduct(id: string): void {
    this.product = this.productService.getProductById(id);
    if (!this.product) {
      this.router.navigate(['/products']);
      return;
    }

    this.currentImageIndex = 0;
    this.selectedSize = null;
    this.quantity = 1;
    this.addedToCart = false;
    this.loadSimilarProducts();
    this.loadReviews();
    window.scrollTo(0, 0);
  }

  loadReviews(): void {
    if (this.product) {
      this.subscription.add(
        this.reviewService.getReviewsByProductId(this.product.id).subscribe(reviews => {
          this.reviews = reviews;
        })
      );
    }
  }

  submitReview(): void {
    if (this.reviewForm.invalid || !this.product) return;

    this.reviewService.addReview({
      productId: this.product.id,
      user: 'You', // In a real app, this would be the logged-in user's name
      ...this.reviewForm.value
    });

    this.reviewForm.reset({ rating: 5 });
    this.showReviewForm = false;
  }

  loadSimilarProducts(): void {
    if (this.product) {
      this.subscription.add(
        this.productService.getSimilarProducts(this.product.id, this.product.category).subscribe(similar => {
          this.similarProducts = similar;
        })
      );
    }
  }

  selectSize(size: string): void {
    const sizeInfo = this.product?.availableSizes.find(s => s.size === size);
    if (sizeInfo?.available) {
      this.selectedSize = size;
    }
  }

  isSizeAvailable(size: string): boolean {
    return this.product?.availableSizes.find(s => s.size === size)?.available || false;
  }

  onQuantityChange(newQuantity: number): void {
    this.quantity = newQuantity;
  }

  selectImage(index: number): void {
    this.currentImageIndex = index;
  }

  nextImage(): void {
    if (this.product && this.currentImageIndex < this.product.images.length - 1) {
      this.currentImageIndex++;
    } else {
      this.currentImageIndex = 0;
    }
  }

  prevImage(): void {
    if (this.product && this.currentImageIndex > 0) {
      this.currentImageIndex--;
    } else if (this.product) {
      this.currentImageIndex = this.product.images.length - 1;
    }
  }

  addToCart(): void {
    if (!this.product || !this.selectedSize) {
      alert('Please select a size');
      return;
    }

    this.cartService.addToCart({
      product: this.product,
      quantity: this.quantity,
      selectedSize: this.selectedSize
    });

    this.addedToCart = true;
    setTimeout(() => {
      this.addedToCart = false;
    }, 2000);
  }

  goBack(): void {
    this.router.navigate(['/products']);
  }

  navigateToProduct(id: string): void {
    this.router.navigate(['/product', id]);
  }
}
