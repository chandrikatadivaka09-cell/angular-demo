import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Review {
    id: string;
    productId: string;
    user: string;
    rating: number;
    comment: string;
    date: string;
}

@Injectable({
    providedIn: 'root'
})
export class ReviewService {
    private reviewsSubject = new BehaviorSubject<Review[]>([]);
    public reviews$ = this.reviewsSubject.asObservable();

    constructor() {
        // Initial mock reviews
        this.reviewsSubject.next([
            { id: '1', productId: '1', user: 'Anita M.', rating: 5, comment: 'Absolutely love the quality and fit!', date: 'Jan 15, 2024' },
            { id: '2', productId: '1', user: 'Rajesh K.', rating: 4, comment: 'Very comfortable, but color is slightly different from pics.', date: 'Dec 20, 2023' }
        ]);
    }

    getReviewsByProductId(productId: string): Observable<Review[]> {
        return this.reviews$.pipe(
            map(reviews => reviews.filter(r => r.productId === productId))
        );
    }

    addReview(review: Omit<Review, 'id' | 'date'>): void {
        const newReview: Review = {
            ...review,
            id: Math.random().toString(36).substr(2, 9),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        };
        this.reviewsSubject.next([newReview, ...this.reviewsSubject.value]);
    }
}
