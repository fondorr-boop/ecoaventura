import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, AppUser } from '../services/auth.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
  standalone: false
})
export class AdminPage {
  private auth = inject(AuthService);
  private router = inject(Router);

  users: AppUser[] = [];
  selectedUser: AppUser | null = null;
  selectedUserOriginalEmail: string | null = null;
  search = '';

  constructor() {
    this.loadUsers();
  }

  async loadUsers() {
    this.users = await this.auth.getUsers();
  }

  async selectUser(user: AppUser) {
    this.selectedUser = { ...user };
    this.selectedUserOriginalEmail = user.email;
  }

  async saveUser() {
    if (!this.selectedUser) {
      return;
    }
    await this.auth.updateUser(this.selectedUser, this.selectedUserOriginalEmail ?? this.selectedUser.email);
    await this.loadUsers();
  }

  async deleteUser(user: AppUser) {
    if (user.role === 'admin') {
      return;
    }
    await this.auth.deleteUser(user.email);
    this.selectedUser = null;
    await this.loadUsers();
  }

  goHome() {
    this.router.navigateByUrl('/tabs/tab1', { replaceUrl: true });
  }

  filterUsers() {
    const normalized = this.search.toLowerCase();
    return this.users.filter(user =>
      user.nombre.toLowerCase().includes(normalized) ||
      user.email.toLowerCase().includes(normalized) ||
      user.role.toLowerCase().includes(normalized)
    );
  }
}
