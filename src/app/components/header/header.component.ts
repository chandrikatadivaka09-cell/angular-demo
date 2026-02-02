import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Notification } from '../../models/notification.model';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  cartCount$!: Observable<number>;
  isAuthenticated$!: Observable<boolean>;
  categories = ['Men', 'Women', 'Electronics', 'Jewelry', 'Laptops', 'Home & Living', 'Beauty', 'Sports'];
  searchTerm: string = '';
  user: User | null = null;
  unreadCount$!: Observable<number>;
  notifications$!: Observable<Notification[]>;
  isNotificationsOpen: boolean = false;

  constructor(
    private cartService: CartService,
    private authService: AuthService,
    private notificationService: NotificationService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cartCount$ = this.cartService.summary$.pipe(
      map(summary => summary.itemCount)
    );
    this.isAuthenticated$ = this.authService.isAuthenticated$;
    this.authService.currentUser$.subscribe(user => this.user = user);

    this.unreadCount$ = this.notificationService.unreadCount$;
    this.notifications$ = this.notificationService.notifications$;

    // Initial dummy notification if none exist
    this.notifications$.subscribe(notes => {
      if (notes.length === 0) {
        this.notificationService.addNotification({
          title: 'Welcome to ComfyPlace!',
          message: 'Discover our latest collections and exclusive offers.',
          type: 'success'
        });
      }
    });


  }

  onSearch(): void {
    if (this.searchTerm.trim()) {
      this.router.navigate(['/products'], { queryParams: { search: this.searchTerm } });
    }
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/products']);
  }

  getCartCount(): number {
    const items = this.cartService.getCart();
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }

  toggleNotifications(): void {
    this.isNotificationsOpen = !this.isNotificationsOpen;
  }

  markAsRead(id: string): void {
    this.notificationService.markAsRead(id);
  }

  markAllAsRead(): void {
    this.notificationService.markAllAsRead();
  }

  clearNotifications(): void {
    this.notificationService.clearAll();
  }

  deleteNotification(id: string, event: Event): void {
    event.stopPropagation();
    this.notificationService.removeNotification(id);
  }
}
