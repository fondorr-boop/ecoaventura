import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.page.html',
  styleUrls: ['./booking.page.scss'],
  standalone: false
})
export class BookingPage implements OnInit {
  bookingData: any = null;
  selectedDate = '';
  guests = 2;
  availableDates: string[] = [];
  minDate = '';
  maxDate = '';

  private router = inject(Router);
  private storage = inject(Storage);

  async ngOnInit() {
    await this.storage.create();
    this.cargarReserva();
    this.generarFechas();
  }

  async cargarReserva() {
    this.bookingData = await this.storage.get('reservaActual');
    if (!this.bookingData) {
      this.bookingData = {
        type: 'excursion',
        id: 'rafting-camu',
        name: 'Rafting Río Camú',
        price: 300,
        quantity: 1,
        total: 300,
        image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=800'
      };
    }
    if (this.bookingData.type === 'villa') {
      this.guests = 2; 
    }
  }

  generarFechas() {
    const today = new Date();
    const pad = (value: number) => value.toString().padStart(2, '0');
    const toDateString = (date: Date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

    const min = new Date(today);
    const max = new Date(today);
    max.setDate(max.getDate() + 30);

    this.minDate = toDateString(min);
    this.maxDate = toDateString(max);

    const dates = [];
    for (let i = 0; i < 31; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      dates.push(toDateString(date));
    }
    this.availableDates = dates;
  }

  formatDate(dateStr: string) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-DO', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  formatDateShort(dateStr: string) {
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('es-DO', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  }

  get total() {
    if (!this.bookingData) return 0;
    if (this.bookingData.type === 'excursion') {
      return this.bookingData.price * this.guests;
    }
    return this.bookingData.price * this.bookingData.quantity;
  }

  increaseGuests() {
    if (this.guests < 8) {
      this.guests++;
    }
  }

  decreaseGuests() {
    if (this.guests > 1) {
      this.guests--;
    }
  }

  goBack() {
    if (this.bookingData && this.bookingData.type === 'villa') {
      this.router.navigateByUrl(`/villa/${this.bookingData.id}`);
    } else if (this.bookingData) {
      this.router.navigateByUrl(`/excursion/${this.bookingData.id}`);
    } else {
      this.router.navigateByUrl('/tabs/tab1');
    }
  }

  async confirmBooking() {
    if (!this.selectedDate) return;

    const receipt = {
      name: this.bookingData.name,
      type: this.bookingData.type,
      date: this.formatDateShort(this.selectedDate),
      guests: this.guests,
      quantity: this.bookingData.quantity, 
      total: this.total,
      code: 'EA-' + Math.floor(100000 + Math.random() * 900000)
    };

    await this.storage.set('confirmacionReserva', receipt);
    this.router.navigateByUrl('/confirmation');
  }
}
