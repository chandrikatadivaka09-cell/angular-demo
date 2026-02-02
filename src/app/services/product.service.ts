import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, map, of, catchError } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = 'https://fakestoreapi.com/products';
  private productsSubject = new BehaviorSubject<Product[]>([]);
  public products$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.http.get<any[]>(this.apiUrl).pipe(
      map(apiProducts => {
        const mapped = apiProducts.map(p => this.mapApiProduct(p));
        const synthetic = this.generateSyntheticProducts();
        return [...mapped, ...synthetic];
      }),
      catchError(err => {
        console.error('Error fetching products', err);
        return of(this.generateSyntheticProducts()); // Fallback to only synthetic if API fails
      })
    ).subscribe(products => {
      this.productsSubject.next(products);
    });
  }

  private mapApiProduct(apiP: any): Product {
    let category = '';
    switch (apiP.category) {
      case "men's clothing": category = 'Men'; break;
      case "women's clothing": category = 'Women'; break;
      case "electronics": category = 'Electronics'; break;
      case "jewelery": category = 'Jewelry'; break;
      default: category = 'General';
    }

    return {
      id: apiP.id.toString(),
      name: apiP.title,
      subtitle: apiP.category,
      description: apiP.description,
      price: Math.floor(apiP.price * 80),
      oldPrice: Math.floor(apiP.price * 105),
      images: [apiP.image, apiP.image, apiP.image],
      category: category,
      subCategory: this.deriveSubCategory(apiP.title, category),
      rating: apiP.rating || { rate: 0, count: 0 },
      soldCount: Math.floor(Math.random() * 500) + 50,
      availableSizes: this.generateSizes(category)
    };
  }

  private generateSyntheticProducts(): Product[] {
    const products: Product[] = [];
    const imageMapping: { [key: string]: string[] } = {
      'Laptops': [
        'https://images.unsplash.com/photo-1517336713931-457229ec1004?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80'
      ],
      'Home & Living': [
        'https://images.unsplash.com/photo-1505797149-43b0069ec26b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1550985616-10810253b84d?auto=format&fit=crop&w=800&q=80'
      ],
      'Beauty': [
        'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8?auto=format&fit=crop&w=800&q=80'
      ],
      'Sports': [
        'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1517836357463-d25dfeac00ac?auto=format&fit=crop&w=800&q=80',
        'https://images.unsplash.com/photo-1518459031867-a89b944bffe4?auto=format&fit=crop&w=800&q=80'
      ]
    };

    const data = [
      { category: 'Laptops', names: ['MacBook Pro 16', 'Zenbook Duo', 'ThinkPad X1', 'Razer Blade 15', 'HP Spectre x360'] },
      { category: 'Home & Living', names: ['Ergonomic Chair', 'Smart LED Bulb', 'Ceramic Vase Set', 'Weighted Blanket', 'RoboVac 3000'] },
      { category: 'Beauty', names: ['Hydrating Serum', 'Matte Lipstick', 'Sunscreen SPF 50', 'Hair Growth Oil', 'Eye Cream'] },
      { category: 'Sports', names: ['Yoga Mat', 'Adjustable Dumbbells', 'Resistance Bands', 'Basketball Pro', 'Running Shoes'] }
    ];

    let idCounter = 1;
    data.forEach(group => {
      const categoryImages = imageMapping[group.category] || ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80'];
      group.names.forEach((name, nameIdx) => {
        for (let i = 1; i <= 3; i++) { // 3 variations per item
          const imgUrl = categoryImages[(nameIdx + i) % categoryImages.length];
          products.push({
            id: `syn-${idCounter++}`,
            name: i === 1 ? name : `${name} (V${i})`,
            subtitle: `Best of ${group.category}`,
            description: `High-quality ${name} from our ${group.category} collection. Tested for durability and style.`,
            price: Math.floor(Math.random() * 50000) + 1000,
            oldPrice: Math.floor(Math.random() * 60000) + 2000,
            images: this.getProductImage(name, i, imgUrl),
            category: group.category,
            subCategory: this.deriveSubCategory(name, group.category),
            rating: { rate: Number((Math.random() * 2 + 3).toFixed(1)), count: Math.floor(Math.random() * 1000) },
            soldCount: Math.floor(Math.random() * 2000),
            availableSizes: this.generateSizes(group.category)
          });
        }
      });
    });
    return products;
  }

  private getProductImage(name: string, variant: number, fallback: string): string[] {
    const localMapping: { [key: string]: string } = {
      'Ergonomic Chair_1': 'assets/images/products/ergonomic-chair.png',
      'Ergonomic Chair_3': 'assets/images/products/ergonomic-chair-v3.png',
      'Smart LED Bulb_1': 'assets/images/products/smart-bulb.png',
      'Smart LED Bulb_2': 'assets/images/products/smart-bulb-v2.png',
    };

    const key = `${name}_${variant}`;
    const localUrl = localMapping[key];
    return localUrl ? [localUrl, localUrl, localUrl] : [fallback, fallback, fallback];
  }

  private deriveSubCategory(name: string, category: string): string {
    const n = name.toLowerCase();
    if (category === 'Men' || category === 'Women') {
      if (n.includes('shirt') || n.includes('top')) return 'Shirts & Tops';
      if (n.includes('jacket') || n.includes('coat')) return 'Jackets';
      if (n.includes('pant') || n.includes('jeans') || n.includes('trouser')) return 'Pants';
      return 'Clothing';
    }
    if (category === 'Electronics' || category === 'Laptops') {
      if (n.includes('macbook') || n.includes('laptop') || n.includes('zenbook') || n.includes('thinkpad')) return 'Laptops';
      if (n.includes('drive') || n.includes('ssd') || n.includes('hdd')) return 'Storage';
      if (n.includes('monitor') || n.includes('screen')) return 'Monitors';
      if (n.includes('speaker') || n.includes('audio')) return 'Audio';
      return 'Tech';
    }
    if (category === 'Home & Living') {
      if (n.includes('chair')) return 'Chairs';
      if (n.includes('bulb') || n.includes('light')) return 'Lighting';
      if (n.includes('vase') || n.includes('decor')) return 'Home Decor';
      return 'Home & Living';
    }
    if (category === 'Jewelry') {
      if (n.includes('ring')) return 'Rings';
      if (n.includes('necklace') || n.includes('chain')) return 'Necklaces';
      if (n.includes('bracelet')) return 'Bracelets';
      return 'Jewelry';
    }
    if (category === 'Beauty') {
      if (n.includes('cream') || n.includes('serum') || n.includes('sunscreen')) return 'Skincare';
      if (n.includes('lipstick') || n.includes('matte')) return 'Makeup';
      if (n.includes('hair') || n.includes('oil')) return 'Haircare';
      return 'Beauty';
    }
    if (category === 'Sports') {
      if (n.includes('mat') || n.includes('yoga')) return 'Yoga & Fitness';
      if (n.includes('shoe') || n.includes('running')) return 'Footwear';
      if (n.includes('dumbbell') || n.includes('band')) return 'Equipment';
      return 'Sports Gear';
    }
    return category;
  }

  private generateSizes(category: string): { size: string, available: boolean }[] {
    if (['Electronics', 'Jewelry', 'Laptops', 'Home & Living', 'Beauty'].includes(category)) {
      return [{ size: 'One Size', available: true }];
    }
    return [
      { size: 'S', available: Math.random() > 0.3 },
      { size: 'M', available: Math.random() > 0.2 },
      { size: 'L', available: Math.random() > 0.4 },
      { size: 'XL', available: Math.random() > 0.5 }
    ];
  }

  getProducts(): Observable<Product[]> {
    return this.products$;
  }

  getProductById(id: string): Product | undefined {
    return this.productsSubject.value.find(p => p.id === id);
  }

  getSimilarProducts(productId: string, category: string): Observable<Product[]> {
    return this.products$.pipe(
      map(products => products.filter(p => p.category === category && p.id !== productId).slice(0, 4))
    );
  }

  getFilteredProducts(searchTerm: string, filters: any): Observable<Product[]> {
    return this.products$.pipe(
      map(products => {
        return products.filter(p => {
          const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.description.toLowerCase().includes(searchTerm.toLowerCase());
          const matchesCategory = filters.categories.length === 0 || filters.categories.includes(p.category);
          const matchesSubCategory = !filters.subCategories || filters.subCategories.length === 0 ||
            (p.subCategory && filters.subCategories.includes(p.subCategory));
          const matchesPrice = p.price >= (filters.minPrice || 0) && p.price <= (filters.maxPrice || 1000000);
          const matchesRating = !filters.minRating || p.rating.rate >= filters.minRating;
          return matchesSearch && matchesCategory && matchesSubCategory && matchesPrice && matchesRating;
        });
      })
    );
  }
}
