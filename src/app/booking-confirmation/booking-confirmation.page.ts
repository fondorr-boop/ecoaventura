import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-booking-confirmation',
  templateUrl: './booking-confirmation.page.html',
  standalone: false
})
export class BookingConfirmationPage implements OnInit {
  receipt: any = null;

  private router = inject(Router);
  private storage = inject(Storage);

  async ngOnInit() {
    await this.storage.create();
    this.cargarRecibo();
  }

  async cargarRecibo() {
    this.receipt = await this.storage.get('confirmacionReserva');
    if (!this.receipt) {
      this.receipt = {
        name: 'Rafting Río Camú',
        type: 'excursion',
        date: '15 Jun 2026',
        guests: 2,
        quantity: 1,
        total: 600,
        code: 'EA-425106'
      };
    }
  }

  goToMenu() {
    this.router.navigateByUrl('/tabs/tab1');
  }
}
