import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor() {}

  setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  updateUserProfile(user: User): Observable<User> {
    return new Observable(observer => {
      setTimeout(() => {
        this.setCurrentUser(user);
        observer.next(user);
        observer.complete();
      }, 500);
    });
  }

  maskEmail(email: string): string {
    const [username, domain] = email.split('@');
    if (username.length <= 2) {
      return email;
    }
    const masked = username.charAt(0) + '*'.repeat(username.length - 2) + username.charAt(username.length - 1);
    return `${masked}@${domain}`;
  }

  maskPhoneNumber(phoneNumber: string): string {
    if (phoneNumber.length <= 4) {
      return phoneNumber;
    }
    const lastFour = phoneNumber.slice(-4);
    return '*'.repeat(phoneNumber.length - 4) + lastFour;
  }

  maskPassword(): string {
    return '******';
  }
}
