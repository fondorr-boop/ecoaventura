import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService, AppUser } from '../services/auth.service';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false,
})
export class TabsPage {
  private auth = inject(AuthService);
  currentUser$: Observable<AppUser | null> = this.auth.currentUser$;

  constructor() {}

}
