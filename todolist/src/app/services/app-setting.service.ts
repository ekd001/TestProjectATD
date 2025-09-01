import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppSettingService {
  private title = 'TO DO LIST';
  private themeSubject = new BehaviorSubject<'light' | 'dark'>('light');
  theme$ = this.themeSubject.asObservable();

  getAppTitle(): string {
    return this.title;
  }

  setTheme(theme: 'light' | 'dark') {
    this.themeSubject.next(theme);
  }

  getCurrentTheme() {
    return this.themeSubject.value;
  }
}
