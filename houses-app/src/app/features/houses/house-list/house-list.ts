// src/app/features/houses/house-list/house-list.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HouseService, House } from '../../../core/services/house.service';

@Component({
  standalone: true,
  selector: 'house-list',
  imports: [CommonModule],
  template: `
    <section style="padding:20px;">
      <h1>Available Houses</h1>

      <input
        type="text"
        placeholder="Search by name or location..."
        (input)="onSearch($any($event.target).value)"
        style="padding:8px; width:60%; max-width:420px; margin-bottom:16px;"
      />

      @if (houses && houses.length > 0) {
        <div style="display:flex; flex-wrap:wrap; gap:16px;">
          @for (h of houses; track h._id) {
            <div
              style="border:1px solid #ccc; padding:12px; width:220px; cursor:pointer;"
              (click)="open(h._id || h.id)"
            >
              <h3>{{ h.name }}</h3>
              <p>{{ h.location }}</p>
              <p style="font-weight:600;">₹{{ h.price }}</p>
              @if (h.sold) { <span style="background:#d32f2f;color:white;padding:4px 8px;border-radius:4px;">SOLD</span> }
            </div>
          }
        </div>
      } @else {
        <p>No houses found / loading...</p>
      }
    </section>
  `
})
export class HouseList {
  houses: House[] = [];

  constructor(private hs: HouseService, private router: Router) {
    this.load();
  }

  load(q?: string) {
    this.hs.getAll(q).subscribe({
      next: (data: House[]) => this.houses = data,
      error: (err: any) => {
        console.error('Failed to load houses', err);
        this.houses = [];
      }
    });
  }

  onSearch(q: string) {
    this.load(q);
  }

  open(id: string | number | undefined) {
    if (!id) return;
    this.router.navigate(['/houses', id]);
  }
}
