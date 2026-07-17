import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-villa-detail',
  templateUrl: './villa-detail.page.html',
  standalone: false
})
export class VillaDetailPage implements OnInit {
  villaId = 'villa-pinar';
  nights = 1;
  pricePerNight = 420;

  villasData: Record<string, any> = {
    'villa-pinar': {
      name: 'Villa Pinar del Río',
      image: 'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800',
      price: 420,
      rating: 4.9,
      reviews: 56,
      bedrooms: 3,
      bathrooms: 2,
      guests: 6,
      location: 'Jarabacoa, La Vega',
      description: 'Villa premium con vista panorámica a las montañas de Jarabacoa. Rodeada de naturaleza, con piscina privada y todas las comodidades de un hotel boutique en un entorno natural único.',
    },
    'villa-eco': {
      name: 'Cabaña Eco Verde',
      image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
      price: 280,
      rating: 4.7,
      reviews: 34,
      bedrooms: 2,
      bathrooms: 1,
      guests: 4,
      location: 'Jarabacoa, La Vega',
      description: 'Cabaña ecológica construida con materiales sustentables. Ofrece una inmersión completa en el bosque con senderos privados y energía solar.',
    },
    'villa-vista': {
      name: 'Villa Vista al Pico',
      image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800',
      price: 550,
      rating: 4.8,
      reviews: 42,
      bedrooms: 4,
      bathrooms: 3,
      guests: 8,
      location: 'Jarabacoa, La Vega',
      description: 'Villa de lujo con vistas espectaculares al Pico Duarte. Cuenta con amplias terrazas, jacuzzi climatizado al aire libre y chimenea acogedora.',
    }
  };

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private storage = inject(Storage);

  async ngOnInit() {
    await this.storage.create();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id && this.villasData[id]) {
        this.villaId = id;
        this.pricePerNight = this.villasData[id].price;
      }
    });
  }

  get villa() {
    return this.villasData[this.villaId];
  }

  get total() {
    return this.pricePerNight * this.nights;
  }

  goBack() {
    this.router.navigateByUrl('/villas');
  }

  increaseNights() {
    if (this.nights < 14) {
      this.nights++;
    }
  }

  decreaseNights() {
    if (this.nights > 1) {
      this.nights--;
    }
  }

  async reserve() {
    const booking = {
      type: 'villa',
      id: this.villaId,
      name: this.villa.name,
      price: this.pricePerNight,
      quantity: this.nights, 
      total: this.total,
      image: this.villa.image
    };
    await this.storage.set('reservaActual', booking);
    this.router.navigateByUrl('/booking');
  }
}
