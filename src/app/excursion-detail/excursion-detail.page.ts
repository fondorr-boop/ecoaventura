import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-excursion-detail',
  templateUrl: './excursion-detail.page.html',
  standalone: false
})
export class ExcursionDetailPage implements OnInit {
  excursionId = 'rafting-camu';

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private storage = inject(Storage);

  excursionsData: Record<string, any> = {
    'rafting-camu': {
      title: 'Rafting en el Río Camú',
      location: 'Jarabacoa, República Dominicana',
      image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=800',
      description: 'Vive la aventura más emocionante del Caribe descendiendo los rápidos del Río Yaque del Norte con guías expertos certificados.',
      fullDescription: 'Experimenta la emoción del rafting en las aguas cristalinas del Río Camú. Este tour incluye rápidos de clase III y IV, perfectos para aventureros que buscan adrenalina y diversión. Nuestros guías certificados te acompañarán durante todo el recorrido.',
      price: 300,
      rating: 4.9,
      reviews: 128,
      difficulty: 'Moderada',
      difficultyClass: 'text-orange-400',
      spots: '8'
    },
    'zipline': {
      title: 'Zipline Aventura',
      location: 'Jarabacoa, República Dominicana',
      image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=800',
      description: 'Vuela sobre las copas de los árboles y disfruta de las vistas panorámicas de las montañas de Jarabacoa.',
      fullDescription: 'Nuestro circuito de canopy (Zipline) cuenta con múltiples cables que cruzan el valle y el río. Es una experiencia segura y emocionante para toda la familia.',
      price: 180,
      rating: 4.7,
      reviews: 89,
      difficulty: 'Fácil',
      difficultyClass: 'text-green-400',
      spots: '12'
    },
    'senderismo': {
      title: 'Senderismo Pico Duarte',
      location: 'Cordillera Central, República Dominicana',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800',
      description: 'Conquista la cima más alta del Caribe en una expedición de varios días guiada por expertos locales.',
      fullDescription: 'Una caminata desafiante pero gratificante hacia la cima del Pico Duarte. Disfruta de la flora y fauna endémicas, acampa bajo las estrellas y maravíllate con el amanecer desde el techo del Caribe.',
      price: 220,
      rating: 4.8,
      reviews: 156,
      difficulty: 'Difícil',
      difficultyClass: 'text-red-400',
      spots: '6'
    }
  };

  features = [
    { icon: 'time-outline', label: 'Duración', value: '1 Día', valueClass: 'text-app-text' },
    { icon: 'fitness-outline', label: 'Dificultad', value: 'Moderada', valueClass: 'text-orange-400' },
    { icon: 'people-outline', label: 'Cupos disp.', value: '8', valueClass: 'text-app-text' },
    { icon: 'shield-checkmark-outline', label: 'Seguro', value: 'Incluido', valueClass: 'text-green-400' }
  ];

  includesList = [
    'Equipo de seguridad completo (casco, chaleco, remo)',
    'Guía certificado bilingüe (español/inglés)',
    'Fotos y video profesional de la experiencia',
    'Refrigerio y agua embotellada',
    'Transporte desde/hacia tu hospedaje',
    'Seguro de accidentes'
  ];

  async ngOnInit() {
    await this.storage.create();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id && this.excursionsData[id]) {
        this.excursionId = id;
        this.features[1].value = this.excursion.difficulty;
        this.features[1].valueClass = this.excursion.difficultyClass;
        this.features[2].value = this.excursion.spots;
        
        if (id === 'senderismo') {
          this.features[0].value = '3 Días';
        } else {
          this.features[0].value = '1 Día';
        }
      }
    });
  }

  get excursion() {
    return this.excursionsData[this.excursionId];
  }

  goBack() {
    this.router.navigateByUrl('/tabs/tab1');
  }

  async reserve() {
    const booking = {
      type: 'excursion',
      id: this.excursionId,
      name: this.excursion.title,
      price: this.excursion.price,
      quantity: 1, 
      total: this.excursion.price,
      image: this.excursion.image
    };
    await this.storage.set('reservaActual', booking);
    this.router.navigateByUrl('/booking');
  }
}
