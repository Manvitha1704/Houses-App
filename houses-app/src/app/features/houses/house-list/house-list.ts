// src/app/features/houses/house-list/house-list.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { HouseService, House } from '../../../core/services/house.service';
import { AuthService } from '../../../core/services/auth';

@Component({
  standalone: true,
  selector: 'house-list',
  imports: [CommonModule],
  template: `
    <section style="padding:20px;">
      <h1>Available Houses</h1>

      <div style="display:flex; justify-content:space-between; align-items:center; max-width:600px;">
        <input
          type="text"
          placeholder="Search by name or location..."
          (input)="onSearch($any($event.target).value)"
          style="padding:8px; flex:1; max-width:420px; margin-right:16px;"
        />

        @if (auth.isLoggedIn()) {
          <button (click)="add()" style="padding:8px 14px;">
            + Add House
          </button>
        }
      </div>

      @if (houses && houses.length > 0) {
        <div style="display:flex; flex-wrap:wrap; gap:16px; margin-top:16px;">
          @for (h of houses; track h._id) {
            <div
              style="border:1px solid #ccc; padding:12px; width:240px;"
            >
              <h3 style="margin-top:0; cursor:pointer;" (click)="open(h._id || h.id)">
                {{ h.name }}
              </h3>
              <p>{{ h.location }}</p>
              <p style="font-weight:600;">₹{{ h.price }}</p>

              @if (h.sold) {
                <span style="background:#d32f2f;color:white;padding:4px 8px;border-radius:4px;">SOLD</span>
              }

              @if (auth.isLoggedIn()) {
                <div style="margin-top:10px; display:flex; gap:8px;">
                  <button (click)="edit(h._id || h.id)">Edit</button>
                  <button (click)="remove(h._id || h.id)">Delete</button>
                </div>
              }
            </div>
          }
        </div>
      } @else {
        <p style="margin-top:16px;">No houses found / loading...</p>
      }
    </section>
  `
})
export class HouseList {
  houses: House[] = [];
  auth = inject(AuthService);

  constructor(private hs: HouseService, private router: Router) {
    this.load();
  }

  load(q?: string) {
    this.hs.getAll(q).subscribe({
      next: (data: House[]) => (this.houses = data),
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

  add() {
    this.router.navigate(['/houses/new']);
  }

  edit(id: string | number | undefined) {
    if (!id) return;
    this.router.navigate(['/houses', id, 'edit']);
  }

  remove(id: string | number | undefined) {
    if (!id) return;
    if (!confirm('Delete this house?')) return;

    this.hs.delete(String(id)).subscribe({
      next: () => this.load(),
      error: err => console.error('Failed to delete', err)
    });
  }
}
