// src/app/features/houses/house-edit/house-edit.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HouseService, House } from '../../../core/services/house.service';

@Component({
  standalone: true,
  selector: 'house-edit',
  imports: [CommonModule, FormsModule],
  template: `
    <section style="padding:20px; max-width:480px;">
      <h1>{{ isEdit ? 'Edit House' : 'Create House' }}</h1>

      <form (ngSubmit)="save()" #form="ngForm">
        <label>
          Name<br />
          <input
            [(ngModel)]="model.name"
            name="name"
            required
            style="width:100%; padding:8px; margin-bottom:12px;"
          />
        </label>

        <label>
          Location<br />
          <input
            [(ngModel)]="model.location"
            name="location"
            style="width:100%; padding:8px; margin-bottom:12px;"
          />
        </label>

        <label>
          Price<br />
          <input
            type="number"
            [(ngModel)]="model.price"
            name="price"
            required
            style="width:100%; padding:8px; margin-bottom:12px;"
          />
        </label>

        <label>
          Description<br />
          <textarea
            [(ngModel)]="model.description"
            name="description"
            rows="3"
            style="width:100%; padding:8px; margin-bottom:12px;"
          ></textarea>
        </label>

        <label style="display:flex; align-items:center; gap:6px; margin-bottom:16px;">
          <input type="checkbox" [(ngModel)]="model.sold" name="sold" />
          Mark as sold
        </label>

        <button
          type="submit"
          [disabled]="form.invalid"
          style="padding:8px 14px; margin-right:8px;"
        >
          Save
        </button>

        <button type="button" (click)="cancel()" style="padding:8px 14px;">
          Cancel
        </button>

        <p *ngIf="error" style="color:red; margin-top:10px;">{{ error }}</p>
      </form>
    </section>
  `
})
export class HouseEdit {
  isEdit = false;
  id: string | null = null;
  error = '';

  // form model
  model: Partial<House> = {
    name: '',
    location: '',
    price: 0,
    description: '',
    sold: false
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private hs: HouseService
  ) {
    const paramId = this.route.snapshot.paramMap.get('id');
    if (paramId && paramId !== 'new') {
      this.isEdit = true;
      this.id = paramId;
      this.hs.getById(paramId).subscribe({
        next: h => (this.model = { ...h }),
        error: err => {
          console.error(err);
          this.error = 'Failed to load house';
        }
      });
    }
  }

  save() {
    this.error = '';
    if (this.isEdit && this.id) {
      this.hs.update(this.id, this.model).subscribe({
        next: () => this.router.navigate(['/houses']),
        error: err => {
          console.error(err);
          this.error = 'Failed to update house';
        }
      });
    } else {
      this.hs.create(this.model).subscribe({
        next: () => this.router.navigate(['/houses']),
        error: err => {
          console.error(err);
          this.error = 'Failed to create house (are you logged in?)';
        }
      });
    }
  }

  cancel() {
    this.router.navigate(['/houses']);
  }
}
