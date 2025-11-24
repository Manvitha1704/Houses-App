// src/app/core/services/house.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface House {
  _id?: string;   // from backend MongoDB
  id?: number;
  name: string;
  price: number;
  location: string;
  description?: string;
  images?: string[];
  sold?: boolean;
}

@Injectable({ providedIn: 'root' })
export class HouseService {
  private base = 'http://localhost:4000/api/houses';

  constructor(private http: HttpClient) {}

  // GET ALL
  getAll(q?: string): Observable<House[]> {
    const url = q ? `${this.base}?q=${encodeURIComponent(q)}` : this.base;
    return this.http.get<House[]>(url);
  }

  // GET BY ID
  getById(id: string): Observable<House> {
    return this.http.get<House>(`${this.base}/${id}`);
  }

  // CREATE
  create(payload: Partial<House>) {
    return this.http.post<House>(this.base, payload);
  }

  // ⭐ UPDATE — ADD THIS ⭐
  update(id: string, payload: Partial<House>) {
    return this.http.put<House>(`${this.base}/${id}`, payload);
  }

  // ⭐ DELETE — ADD THIS TOO ⭐
  delete(id: string) {
    return this.http.delete(`${this.base}/${id}`);
  }
}
