import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private currentTheme: 'light' | 'dark' = 'dark';

  constructor() {
    const saved = localStorage.getItem('app-theme');
    // Default to dark mode as requested originally
    this.currentTheme = (saved as 'light' | 'dark') || 'dark';
    this.applyTheme(this.currentTheme);
  }

  get theme() {
    return this.currentTheme;
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.applyTheme(this.currentTheme);
  }

  private applyTheme(theme: 'light' | 'dark') {
    const body = document.body;
    const doc = document.documentElement;
    if (theme === 'dark') {
      body.classList.add('dark-theme');
      doc.classList.add('dark');
    } else {
      body.classList.remove('dark-theme');
      doc.classList.remove('dark');
    }
    localStorage.setItem('app-theme', theme);
  }
}
