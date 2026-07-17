import { Injectable, inject } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { BehaviorSubject } from 'rxjs';

export interface AppUser {
  nombre: string;
  email: string;
  password: string;
  level: string;
  role: 'admin' | 'user';
  batterySave?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private storage = inject(Storage);
  private storageReady = this.storage.create();
  private currentUserSubject = new BehaviorSubject<AppUser | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();

  constructor() {
    this.init();
  }

  private normalize(user: any): AppUser {
    const role = user?.role ?? 'user';
    const level = user?.level ?? (role === 'admin' ? 'Administrador' : 'Principiante');
    return {
      nombre: user?.nombre ?? '',
      email: user?.email ?? '',
      password: user?.password ?? '',
      role,
      level,
      batterySave: user?.batterySave ?? false
    };
  }

  private async init() {
    await this.storageReady;
    const savedUser = await this.storage.get('usuarioActivo');
    this.currentUserSubject.next(savedUser ? this.normalize(savedUser) : null);
  }

  private async ensureStorage() {
    await this.storageReady;
  }

  async getUsers(): Promise<AppUser[]> {
    await this.ensureStorage();
    const users = (await this.storage.get('usuarios')) || [];
    return (users as any[]).map(user => this.normalize(user));
  }

  async saveUsers(users: AppUser[]): Promise<void> {
    await this.ensureStorage();
    await this.storage.set('usuarios', users);
  }

  async getCurrentUser(): Promise<AppUser | null> {
    await this.ensureStorage();
    const current = this.currentUserSubject.getValue();
    if (current) {
      return this.normalize(current);
    }
    const savedUser = await this.storage.get('usuarioActivo');
    return savedUser ? this.normalize(savedUser) : null;
  }

  async setCurrentUser(user: AppUser | null): Promise<void> {
    await this.ensureStorage();
    if (user) {
      await this.storage.set('usuarioActivo', user);
      this.currentUserSubject.next(this.normalize(user));
    } else {
      await this.storage.remove('usuarioActivo');
      this.currentUserSubject.next(null);
    }
  }

  async register(data: { nombre: string; email: string; password: string }): Promise<AppUser> {
    const users = await this.getUsers();
    if (users.some(user => user.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error('Ya existe un usuario con ese correo.');
    }
    const adminExists = users.some(user => user.role === 'admin');
    const role: 'admin' | 'user' = adminExists ? 'user' : 'admin';
    const level = role === 'admin' ? 'Administrador' : 'Principiante';
    const newUser: AppUser = {
      nombre: data.nombre,
      email: data.email,
      password: data.password,
      role,
      level
    };
    users.push(newUser);
    await this.saveUsers(users);
    await this.setCurrentUser(newUser);
    return newUser;
  }

  async login(email: string, password: string): Promise<AppUser> {
    const users = await this.getUsers();
    const user = users.find(
      user => user.email.toLowerCase() === email.toLowerCase() && user.password === password
    );
    if (!user) {
      throw new Error('Correo o contraseña incorrectos.');
    }
    const adminExists = users.some(user => user.role === 'admin');
    if (!adminExists) {
      user.role = 'admin';
      user.level = 'Administrador';
      const index = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
      if (index >= 0) {
        users[index] = user;
        await this.saveUsers(users);
      }
    }
    await this.setCurrentUser(user);
    return user;
  }

  async logout(): Promise<void> {
    await this.setCurrentUser(null);
  }

  async isAuthenticated(): Promise<boolean> {
    return !!(await this.getCurrentUser());
  }

  async isAdmin(): Promise<boolean> {
    const user = await this.getCurrentUser();
    return user?.role === 'admin';
  }

  async updateUser(updated: AppUser, originalEmail?: string): Promise<void> {
    const users = await this.getUsers();
    const targetEmail = originalEmail?.toLowerCase() ?? updated.email.toLowerCase();
    const index = users.findIndex(user => user.email.toLowerCase() === targetEmail);
    if (index < 0) {
      throw new Error('Usuario no encontrado.');
    }

    const emailChanged = updated.email.toLowerCase() !== targetEmail;
    if (emailChanged && users.some((user, idx) => idx !== index && user.email.toLowerCase() === updated.email.toLowerCase())) {
      throw new Error('Ese correo ya está en uso.');
    }

    users[index] = this.normalize(updated);
    await this.saveUsers(users);

    const current = await this.getCurrentUser();
    if (current?.email.toLowerCase() === targetEmail) {
      await this.setCurrentUser(updated);
    }
  }

  async deleteUser(email: string): Promise<void> {
    const users = await this.getUsers();
    const filtered = users.filter(user => user.email.toLowerCase() !== email.toLowerCase());
    await this.saveUsers(filtered);
    const current = await this.getCurrentUser();
    if (current?.email.toLowerCase() === email.toLowerCase()) {
      await this.logout();
    }
  }
}
