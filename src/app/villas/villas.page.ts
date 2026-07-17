import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-villas',
  templateUrl: './villas.page.html',
  standalone: false
})
export class VillasPage {
  activeFilter = 'Todas';
  filters = ['Todas', 'Piscina', 'Eco', 'Premium'];

  villas = [
    {
      id: 'villa-pinar',
      name: 'Villa Pinar del Río',
      image: 'https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=600',
      price: 420,
      rating: 4.9,
      reviews: 56,
      bedrooms: 3,
      bathrooms: 2,
      guests: 6,
      location: 'Jarabacoa, La Vega',
      tag: 'Más Vendido',
      amenities: ['wifi', 'parking', 'pool'],
    },
    {
      id: 'villa-eco',
      name: 'Cabaña Eco Verde',
      image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=600',
      price: 280,
      rating: 4.7,
      reviews: 34,
      bedrooms: 2,
      bathrooms: 1,
      guests: 4,
      location: 'Jarabacoa, La Vega',
      tag: 'Eco',
      amenities: ['wifi', 'parking'],
    },
    {
      id: 'villa-vista',
      name: 'Villa Vista al Pico',
      image: 'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=600',
      price: 550,
      rating: 4.8,
      reviews: 42,
      bedrooms: 4,
      bathrooms: 3,
      guests: 8,
      location: 'Jarabacoa, La Vega',
      tag: 'Premium',
      amenities: ['wifi', 'parking', 'pool'],
    },
  ];

  private router = inject(Router);

  get filteredVillas() {
    if (this.activeFilter === 'Todas') {
      return this.villas;
    }
    return this.villas.filter(
      (villa) =>
        villa.tag === this.activeFilter ||
        villa.amenities.includes(this.activeFilter.toLowerCase())
    );
  }

  goBack() {
    this.router.navigateByUrl('/tabs/tab1');
  }

  viewVilla(id: string) {
    this.router.navigateByUrl(`/villa/${id}`);
  }
}
