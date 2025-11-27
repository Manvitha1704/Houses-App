// src/app/core/services/auth.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = 'http://localhost:4000/api/auth';
  private tokenKey = 'token';

  constructor(private http: HttpClient) {}

  login(username: string, password: string) {
    return this.http.post<{ token: string; username: string }>(
      `${this.base}/login`,
      { username, password }
    );
  }

  saveToken(t: string) {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return;
    }
    try {
      localStorage.setItem(this.tokenKey, t);
    } catch {
      // ignore storage errors
    }
  }

  getToken(): string | null {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return null;
    }
    try {
      return localStorage.getItem(this.tokenKey);
    } catch {
      return null;
    }
  }

  logout() {
    if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
      return;
    }
    try {
      localStorage.removeItem(this.tokenKey);
    } catch {
      // ignore
    }
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
