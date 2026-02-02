import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Notification } from '../models/notification.model';

@Injectable({
    providedIn: 'root'
})
export class NotificationService {
    private notificationsSubject = new BehaviorSubject<Notification[]>([]);
    notifications$ = this.notificationsSubject.asObservable();

    unreadCount$ = this.notifications$.pipe(
        map(notifications => notifications.filter(n => !n.isRead).length)
    );

    constructor() {
        this.loadFromStorage();
    }

    addNotification(notification: Partial<Notification>): void {
        const newNotification: Notification = {
            id: Math.random().toString(36).substring(2, 9),
            title: notification.title || 'New Notification',
            message: notification.message || '',
            type: notification.type || 'info',
            timestamp: new Date(),
            isRead: false,
            link: notification.link
        };

        const current = this.notificationsSubject.value;
        this.notificationsSubject.next([newNotification, ...current]);
        this.saveToStorage();
    }

    markAsRead(id: string): void {
        const current = this.notificationsSubject.value;
        const updated = current.map(n => n.id === id ? { ...n, isRead: true } : n);
        this.notificationsSubject.next(updated);
        this.saveToStorage();
    }

    markAllAsRead(): void {
        const current = this.notificationsSubject.value;
        const updated = current.map(n => ({ ...n, isRead: true }));
        this.notificationsSubject.next(updated);
        this.saveToStorage();
    }

    removeNotification(id: string): void {
        const current = this.notificationsSubject.value;
        const updated = current.filter(n => n.id !== id);
        this.notificationsSubject.next(updated);
        this.saveToStorage();
    }

    clearAll(): void {
        this.notificationsSubject.next([]);
        this.saveToStorage();
    }

    private saveToStorage(): void {
        localStorage.setItem('notifications', JSON.stringify(this.notificationsSubject.value));
    }

    private loadFromStorage(): void {
        const saved = localStorage.getItem('notifications');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                // Convert ISO date strings back to Date objects
                const formatted = parsed.map((n: any) => ({
                    ...n,
                    timestamp: new Date(n.timestamp)
                }));
                this.notificationsSubject.next(formatted);
            } catch (e) {
                console.error('Error loading notifications', e);
                this.notificationsSubject.next([]);
            }
        }
    }
}
