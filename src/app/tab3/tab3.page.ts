import { Component, OnDestroy } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { Network, ConnectionStatus } from '@capacitor/network';
import * as L from 'leaflet';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: false,
})
export class Tab3Page implements OnDestroy {
  map: L.Map | undefined;
  marker: L.Marker | undefined;
  currentCoords: { lat: number; lng: number } | undefined;
  networkStatus: ConnectionStatus | undefined;
  networkListener: any;

  constructor() {}

  async ionViewDidEnter() {
    await this.initNetwork();
    this.initMap();
    setTimeout(() => {
      if (this.map) {
        this.map.invalidateSize();
      }
    }, 100);
    this.centerLocation();
  }

  ionViewDidLeave() {
    if (this.map) {
      this.map.remove();
      this.map = undefined;
    }
  }

  async ngOnDestroy() {
    if (this.networkListener) {
      this.networkListener.remove();
    }
  }

  async initNetwork() {
    this.networkStatus = await Network.getStatus();
    this.networkListener = await Network.addListener('networkStatusChange', status => {
      this.networkStatus = status;
    });
  }

  initMap() {
    this.map = L.map('mapId').setView([18.73, -70.16], 8); // Rep. Dominicana center

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(this.map);
  }

  async centerLocation() {
    try {
      const position = await Geolocation.getCurrentPosition();
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      
      if (this.map) {
        this.currentCoords = { lat, lng };
        this.map.setView([lat, lng], 14);
        if (this.marker) {
          this.marker.setLatLng([lat, lng]);
        } else {
          // Solucionar el problema del ícono de Leaflet en Angular
          const icon = L.icon({
            iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
            iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
            shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            iconSize: [25, 41],
            iconAnchor: [12, 41]
          });
          this.marker = L.marker([lat, lng], {icon}).addTo(this.map)
            .bindPopup('¡Estás aquí!')
            .openPopup();
        }
      }
    } catch (e) {
      console.error('Error al obtener la ubicación', e);
    }
  }

  async shareLocation() {
    if (!this.currentCoords) {
      alert('Activa la ubicación primero para compartirla.');
      return;
    }

    const { lat, lng } = this.currentCoords;
    const mapUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    const message = `Mi ubicación en el mapa de senderos: ${mapUrl}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Ubicación de Senderos',
          text: message,
          url: mapUrl
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(message);
        alert('Ubicación copiada al portapapeles.');
      } else {
        window.prompt('Copia esta ubicación:', message);
      }
    } catch (e) {
      console.error('Error compartiendo ubicación', e);
      alert('No se pudo compartir la ubicación.');
    }
  }
}
