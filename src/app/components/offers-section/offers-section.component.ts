import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-offers-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './offers-section.component.html',
  styleUrl: './offers-section.component.css'
})
export class OffersSectionComponent implements OnInit, OnDestroy {
  offers = [
    {
      type: 'purple',
      icon: 'ph ph-tag',
      title: 'FLAT ₹400 OFF',
      subtitle: 'On your first purchase',
      code: 'GIFT400'
    },
    {
      type: 'orange',
      icon: 'ph ph-truck',
      title: 'FREE SHIPPING',
      subtitle: 'On orders above ₹999',
      code: 'FREESHIP'
    },
    {
      type: 'blue',
      icon: 'ph ph-ticket',
      title: '15% CASHBACK',
      subtitle: 'Using E-Shop Wallet',
      code: 'WAL15'
    }
  ];

  currentSlide = 0;
  private interval: any;

  ngOnInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  startAutoPlay() {
    this.interval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  stopAutoPlay() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.offers.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.offers.length) % this.offers.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
    this.stopAutoPlay();
    this.startAutoPlay();
  }
}
