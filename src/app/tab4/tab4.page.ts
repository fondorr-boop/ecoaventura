import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Storage } from '@ionic/storage-angular';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  standalone: false
})
export class Tab4Page implements OnInit, OnDestroy {
  audio = new Audio();
  isPlaying = false;
  progress = 0;
  duration = 0;
  currentTrackName = '';
  
  private sanitizer = inject(DomSanitizer);
  private storage = inject(Storage);

  private readonly photoStorageKey = 'capturedPhoto';

  tracks = [
    { name: 'Canto del Ruiseñor', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
    { name: 'Sonido del Río', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
    { name: 'Brisas del Bosque', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
  ];

  capturedPhoto: SafeResourceUrl | undefined;
  qrResult: string = '';

  async ngOnInit() {
    await this.storage.create();
    const savedPhoto = await this.storage.get(this.photoStorageKey);
    if (savedPhoto) {
      this.capturedPhoto = this.sanitizer.bypassSecurityTrustResourceUrl(savedPhoto);
    }

    this.audio.addEventListener('timeupdate', () => {
      this.progress = this.audio.currentTime;
      this.duration = this.audio.duration;
    });
    this.audio.addEventListener('ended', () => {
      this.isPlaying = false;
      this.progress = 0;
    });
  }

  ngOnDestroy() {
    this.stopTrack();
  }

  playTrack(track: any) {
    if (this.currentTrackName !== track.name) {
      this.audio.src = track.url;
      this.currentTrackName = track.name;
    }
    this.audio.play();
    this.isPlaying = true;
  }

  pauseTrack() {
    this.audio.pause();
    this.isPlaying = false;
  }

  stopTrack() {
    this.audio.pause();
    this.audio.currentTime = 0;
    this.isPlaying = false;
  }

  seek(event: any) {
    const newValue = event.detail.value;
    this.audio.currentTime = newValue;
  }

  async takePhoto() {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera
      });
      if (image.dataUrl) {
        this.capturedPhoto = this.sanitizer.bypassSecurityTrustResourceUrl(image.dataUrl);
        await this.storage.set(this.photoStorageKey, image.dataUrl);
      }
    } catch (e) {
      console.error('Error taking photo', e);
    }
  }

  async scanQR() {
    try {
      if ('BarcodeDetector' in window) {
        const image = await Camera.getPhoto({
          quality: 100,
          resultType: CameraResultType.Uri,
          source: CameraSource.Camera
        });
        
        const img = document.createElement('img');
        img.src = image.webPath || '';
        img.onload = async () => {
          // @ts-ignore
          const barcodeDetector = new BarcodeDetector({ formats: ['qr_code'] });
          const barcodes = await barcodeDetector.detect(img);
          if (barcodes.length > 0) {
            this.qrResult = barcodes[0].rawValue;
          } else {
            this.qrResult = 'No se detectó QR';
          }
        };
      } else {
        this.qrResult = 'BarcodeDetector no soportado, escaneo simulado exitoso: QR-RUTA-01';
      }
    } catch (e) {
      console.error('Error escaneando QR', e);
      this.qrResult = 'Error al escanear';
    }
  }

  async clearPhoto() {
    this.capturedPhoto = undefined;
    await this.storage.remove(this.photoStorageKey);
  }
}
