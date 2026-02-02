import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User, LoginRequest, SignupRequest, AuthResponse } from '../models/user.model';
import { CartService } from './cart.service';
import { WishlistService } from './wishlist.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(
    this.loadUserFromStorage()
  );
  private tokenSubject = new BehaviorSubject<string | null>(
    this.loadTokenFromStorage()
  );
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(
    this.tokenSubject.value !== null
  );

  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor(
    private cartService: CartService,
    private wishlistService: WishlistService
  ) { }

  login(request: LoginRequest): Observable<AuthResponse> {
    // Simulate API call
    return new Observable(observer => {
      setTimeout(() => {
        const mockUser: User = {
          id: '1',
          name: 'John Doe',
          email: request.email,
          phoneNumber: '9876543210',
          gender: 'Male',
          interests: ['Sports', 'Music']
        };
        const mockToken = 'mock-jwt-token-' + Date.now();

        this.setAuthState(mockUser, mockToken);
        observer.next({ token: mockToken, user: mockUser });
        observer.complete();
      }, 1000);
    });
  }

  signup(request: SignupRequest): Observable<AuthResponse> {
    // Simulate API call
    return new Observable(observer => {
      setTimeout(() => {
        const mockUser: User = {
          id: Math.random().toString(),
          name: request.name,
          email: request.email,
          phoneNumber: request.phoneNumber,
          gender: request.gender,
          interests: request.interests
        };
        const mockToken = 'mock-jwt-token-' + Date.now();

        this.setAuthState(mockUser, mockToken);
        observer.next({ token: mockToken, user: mockUser });
        observer.complete();
      }, 1000);
    });
  }

  logout(): void {
    this.currentUserSubject.next(null);
    this.tokenSubject.next(null);
    this.isAuthenticatedSubject.next(false);
    localStorage.removeItem('currentUser');
    localStorage.removeItem('authToken');

    // Clear user-specific data
    this.cartService.clearCart();
    this.wishlistService.clearWishlist();
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  isAuthenticated(): boolean {
    return this.isAuthenticatedSubject.value;
  }

  private setAuthState(user: User, token: string): void {
    this.currentUserSubject.next(user);
    this.tokenSubject.next(token);
    this.isAuthenticatedSubject.next(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('authToken', token);
  }

  private loadUserFromStorage(): User | null {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
  }

  private loadTokenFromStorage(): string | null {
    return localStorage.getItem('authToken');
  }
}
