import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import gsap from 'gsap';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule, Params } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { SearchPipe } from '../../pipes/search.pipe';
import { FilterModalComponent, FilterOptions } from '../filter-modal/filter-modal.component';
import { OffersSectionComponent } from '../offers-section/offers-section.component';
import { WishlistService } from '../../services/wishlist.service';
import { Subscription } from 'rxjs';
import { SkeletonCardComponent } from '../skeleton-card/skeleton-card.component';

@Component({
  selector: 'app-product-page',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SearchPipe, FilterModalComponent, OffersSectionComponent, SkeletonCardComponent],
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.css']
})
export class ProductPageComponent implements OnInit, AfterViewInit {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;
  products: Product[] = [];
  filteredProducts: Product[] = [];
  isLoading: boolean = true;
  searchTerm: string = '';
  isFilterModalOpen: boolean = false;
  currentSlideIndex: { [key: string]: number } = {};
  isHomePage: boolean = true;
  categories = ['Men', 'Women', 'Electronics', 'Jewelry', 'Laptops', 'Home & Living', 'Beauty', 'Sports'];
  availableSubCategories: string[] = [];
  private subscription: Subscription = new Subscription();

  currentFilters: FilterOptions = {
    minPrice: 0,
    maxPrice: 1000000,
    categories: [],
    subCategories: [],
    minRating: 0
  };

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private wishlistService: WishlistService,
    private route: ActivatedRoute,
    private router: Router,
    private el: ElementRef
  ) { }

  ngAfterViewInit(): void {
    // Initial animation if needed, though data loading usually triggers it
  }

  animateCards(): void {
    setTimeout(() => {
      const cards = this.el.nativeElement.querySelectorAll('.product-card');
      if (cards.length === 0) return;

      gsap.fromTo(cards,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          clearProps: 'transform,opacity' // Clean up after animation so hover effects work
        }
      );
    }, 50); // Small delay for DOM render
  }

  toggleWishlist(product: Product): void {
    this.wishlistService.toggleWishlist(product);
  }

  isInWishlist(productId: string): boolean {
    return this.wishlistService.isInWishlist(productId);
  }

  ngOnInit(): void {
    this.subscription.add(
      this.route.queryParams.subscribe((params: Params) => {
        const category = params['category'];
        const search = params['search'];

        if (category) {
          this.currentFilters.categories = [category];
        } else {
          this.currentFilters.categories = [];
        }

        // Reset all secondary filters on category change
        this.currentFilters.minPrice = 0;
        this.currentFilters.maxPrice = 1000000;
        this.currentFilters.minRating = 0;
        this.currentFilters.subCategories = [];

        if (search) {
          this.searchTerm = search;
        }

        this.isHomePage = this.currentFilters.categories.length === 0;
        this.updateAvailableSubCategories();
        this.applyAllFilters();
        this.scrollToTop();
      })
    );

    this.subscription.add(
      this.productService.products$.subscribe(products => {
        this.products = products;
        this.updateAvailableSubCategories();
        this.applyAllFilters();
        this.initSlideIndices();
      })
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  initSlideIndices(): void {
    this.products.forEach(product => {
      this.currentSlideIndex[product.id] = 0;
    });
  }

  openFilterModal(): void {
    this.isFilterModalOpen = true;
  }

  closeFilterModal(): void {
    this.isFilterModalOpen = false;
  }

  onFilterApply(filters: FilterOptions): void {
    this.currentFilters = filters;
    this.applyAllFilters();
  }

  toggleCategory(category: string): void {
    const index = this.currentFilters.categories.indexOf(category);
    if (index > -1) {
      this.currentFilters.categories.splice(index, 1);
    } else {
      this.currentFilters.categories.push(category);
    }
    this.currentFilters.subCategories = []; // Reset sub-cats when category changes
    this.isHomePage = this.currentFilters.categories.length === 0;
    this.updateAvailableSubCategories();
    this.applyAllFilters();
  }

  toggleSubCategory(subCat: string): void {
    if (!this.currentFilters.subCategories) {
      this.currentFilters.subCategories = [];
    }
    const index = this.currentFilters.subCategories.indexOf(subCat);
    if (index > -1) {
      this.currentFilters.subCategories.splice(index, 1);
    } else {
      this.currentFilters.subCategories.push(subCat);
    }
    this.applyAllFilters();
  }

  updateAvailableSubCategories(): void {
    const activeCats = this.currentFilters.categories;
    const relevantProducts = activeCats.length === 0
      ? this.products
      : this.products.filter(p => activeCats.includes(p.category));

    const subCats = new Set<string>();
    relevantProducts.forEach(p => {
      if (p.subCategory) subCats.add(p.subCategory);
    });
    this.availableSubCategories = Array.from(subCats).sort();

    // Safety check: remove selected sub-categories that are no longer available in the current context
    if (this.currentFilters.subCategories) {
      this.currentFilters.subCategories = this.currentFilters.subCategories.filter(
        sc => this.availableSubCategories.includes(sc)
      );
    }
  }

  setPriceRange(min: number, max: number): void {
    this.currentFilters.minPrice = min;
    this.currentFilters.maxPrice = max;
    this.applyAllFilters();
  }

  clearFilters(): void {
    this.currentFilters = {
      minPrice: 0,
      maxPrice: 1000000,
      categories: [],
      subCategories: [],
      minRating: 0
    };
    this.searchTerm = '';
    this.updateAvailableSubCategories();
    this.applyAllFilters();
  }

  quickAddToCart(product: Product): void {
    this.cartService.addToCart({
      product: product,
      quantity: 1,
      selectedSize: product.availableSizes[0].size // Default to first available size
    });
    // Optional: show a small toast or notification
  }

  onSearchChange(): void {
    this.applyAllFilters();
  }

  applyAllFilters(): void {
    this.isLoading = true;
    this.subscription.add(
      this.productService.getFilteredProducts(this.searchTerm, this.currentFilters).subscribe(filtered => {
        // Simulate network delay for effect
        setTimeout(() => {
          this.filteredProducts = filtered;
          this.isLoading = false;
          this.animateCards();
        }, 800);
      })
    );
  }

  navigateToProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
  }

  nextSlide(productId: string, images: string[]): void {
    if (this.currentSlideIndex[productId] < images.length - 1) {
      this.currentSlideIndex[productId]++;
    } else {
      this.currentSlideIndex[productId] = 0;
    }
  }

  prevSlide(productId: string, images: string[]): void {
    if (this.currentSlideIndex[productId] > 0) {
      this.currentSlideIndex[productId]--;
    } else {
      this.currentSlideIndex[productId] = images.length - 1;
    }
  }

  goToSlide(productId: string, index: number): void {
    this.currentSlideIndex[productId] = index;
  }

  getCurrentImage(productId: string, images: string[]): string {
    return images[this.currentSlideIndex[productId]];
  }

  private scrollToTop(): void {
    if (this.scrollContainer) {
      this.scrollContainer.nativeElement.scrollTop = 0;
    }
  }
}
