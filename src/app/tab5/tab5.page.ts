import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { BleClient } from '@capacitor-community/bluetooth-le';
import { AuthService, AppUser } from '../services/auth.service';

@Component({
  selector: 'app-tab5',
  templateUrl: './tab5.page.html',
  styleUrls: ['./tab5.page.scss'],
  standalone: false
})
export class Tab5Page implements OnInit {
  private storage = inject(Storage);
  private router = inject(Router);
  private auth = inject(AuthService);

  profile: AppUser = {
    nombre: 'Aventurero',
    email: '',
    password: '',
    level: 'Principiante',
    role: 'user',
    batterySave: false
  };
  isAdmin = false;

  shareHistory: string[] = [];
  bleStatus: string = 'Inactivo';

  async ngOnInit() {
    await this.storage.create();
    await this.loadCurrentUser();
    await this.loadProfile();
  }

  async loadCurrentUser() {
    const current = await this.auth.getCurrentUser();
    if (current) {
      this.profile = current;
      this.isAdmin = current.role === 'admin';
    }
  }

  async loadProfile() {
    const saved = await this.storage.get('perfil');
    if (saved) {
      this.profile = {
        ...this.profile,
        ...saved
      };
    }
  }

  async saveProfile() {
    await this.storage.set('perfil', this.profile);
    if (this.profile.email) {
      await this.auth.updateUser(this.profile);
    }
  }

  goToAdmin() {
    this.router.navigateByUrl('/admin');
  }

  async scanBLE() {
    try {
      this.bleStatus = 'Inicializando...';
      await BleClient.initialize();
      this.bleStatus = 'Escaneando dispositivos cercanos...';
      
      await BleClient.requestLEScan(
        {
          services: [],
        },
        (result) => {
          const name = result.localName || result.device.name || 'Desconocido';
          this.shareHistory.unshift(`Dispositivo BLE: ${name}`);
        }
      );

      setTimeout(async () => {
        await BleClient.stopLEScan();
        this.bleStatus = 'Escaneo finalizado';
      }, 5000);
      
    } catch (e) {
      console.error('Error BLE', e);
      this.bleStatus = 'Escaneo fallido (Se requiere dispositivo físico o permisos)';
      this.shareHistory.unshift(`Simulado: Senderista_Cercano_01`);
    }
  }

  shareNFC() {
    // Simulando comportamiento NFC
    const data = `Perfil compartido: ${this.profile.nombre} (${this.profile.level})`;
    this.shareHistory.unshift(data);
    alert('Has acercado tu dispositivo. Compartiendo datos por NFC...');
  }
}
