import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-skeleton-card',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="skeleton-card">
      <div class="skeleton-image pulse"></div>
      <div class="skeleton-content">
        <div class="skeleton-line title pulse"></div>
        <div class="skeleton-line price pulse"></div>
        <div class="skeleton-line rating pulse"></div>
      </div>
    </div>
  `,
    styles: [`
    .skeleton-card {
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
      background: var(--bg-primary);
    }
    .skeleton-image {
      width: 100%;
      aspect-ratio: 3/4;
      background: var(--bg-secondary);
    }
    .skeleton-content {
      padding: 12px;
    }
    .skeleton-line {
      height: 12px;
      background: var(--bg-secondary);
      border-radius: 4px;
      margin-bottom: 8px;
    }
    .skeleton-line.title { width: 80%; height: 16px; margin-bottom: 12px; }
    .skeleton-line.price { width: 40%; }
    .skeleton-line.rating { width: 60%; margin-top: 12px; }
    
    .pulse {
      animation: pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: .5; }
    }
  `]
})
export class SkeletonCardComponent { }
