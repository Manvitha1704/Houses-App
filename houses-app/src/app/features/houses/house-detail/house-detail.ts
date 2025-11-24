// src/app/features/houses/house-detail/house-detail.ts
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HouseService, House } from '../../../core/services/house.service';

@Component({
  standalone: true,
  selector: 'house-detail',
  template: `
    @if (house) {
      <section style="padding:20px;">
        <h1>{{ house.name }}</h1>
        <p><strong>Location:</strong> {{ house.location }}</p>
        <p><strong>Price:</strong> ₹{{ house.price }}</p>
        <p>{{ house.description }}</p>
      </section>
    } @else {
      <p>Loading...</p>
    }
  `
})
export class HouseDetail {
  house: House | null = null;

  constructor(private route: ActivatedRoute, private hs: HouseService) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.hs.getById(id).subscribe({
        next: (data: House) => this.house = data,
        error: (err: any) => {
          console.error('Failed to load house', err);
          this.house = null;
        }
      });
    }
  }
}
