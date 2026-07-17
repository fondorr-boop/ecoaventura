# ANEXOS — ECOAVENTURA

## Anexo A: Diagramas adicionales

### Diagrama de clases
- **Tab1Page**: maneja noticias, carga de noticias remotas, edición y eliminación de noticias custom.
- **BookingPage**: controla fechas de reserva, límites min/max y guardado de reservas.
- **Tab3Page**: inicializa el mapa Leaflet, obtiene geolocalización y comparte la ubicación.
- **Tab4Page**: captura fotos con Camera, muestra card de foto y guarda la imagen en storage.
- **Services**: `ThemeService`, `AuthService` y `Storage` como dependencias compartidas.

> Nota: En el documento de entrega se puede incluir una imagen generada con Draw.io o un boceto manual del diagrama de clases. El diagrama debe mostrar las relaciones entre páginas y servicios.

### Diagrama de secuencia
- Usuario abre la app y selecciona Noticias.
- `Tab1Page` solicita noticias remotas usando `HttpClient`.
- API RSS -> JSON retorna items.
- `Tab1Page` renderiza noticias en cards.
- Usuario selecciona Reserva.
- `BookingPage` muestra `ion-datetime` y guarda la fecha local.
- Usuario selecciona Senderos.
- `Tab3Page` pide ubicación a `Geolocation` y muestra marcador en Leaflet.
- Usuario captura foto en `Tab4Page`.
- `Camera` devuelve `dataUrl` y la app guarda la foto en `Storage`.

### Diagrama de base de datos
- La app no usa base de datos remota; usa almacenamiento local con `@ionic/storage-angular`.
- Tablas / llaves simuladas:
  - `customNews`: id, title, summary, date, image, source
  - `capturedPhoto`: dataUrl
  - `usuarioActivo`: nombre, role

> Incluye un diagrama tipo tabla con estas entidades y campos en el documento final.

---

## Anexo B: Código fuente completo de los archivos más importantes

### app.module.ts

```ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HttpClientModule } from '@angular/common/http';
import { IonicStorageModule } from '@ionic/storage-angular';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    IonicModule.forRoot(),
    AppRoutingModule,
    HttpClientModule,
    IonicStorageModule.forRoot(),
  ],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }],
  bootstrap: [AppComponent],
})
export class AppModule {}
```

### Servicios clave

#### theme.service.ts

```ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme: 'light' | 'dark' = 'dark';

  toggleTheme() {
    this.theme = this.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('app-theme', this.theme);
  }
}
```

#### auth.service.ts

```ts
import { Injectable, inject } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

export interface AppUser {
  nombre: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storage = inject(Storage);
  private storageReady = this.storage.create();

  async getCurrentUser(): Promise<AppUser | null> {
    await this.storageReady;
    return await this.storage.get('usuarioActivo');
  }
}
```

### Modelos

#### tab1.page.ts — modelo NewsItem

```ts
interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  image?: string;
  source: 'remote' | 'custom';
}
```

#### booking.page.ts — datos de reserva

```ts
interface BookingData {
  name: string;
  selectedDate: string;
  numberOfGuests: number;
}
```

---

## Anexo C: Capturas adicionales

### Pantallas recomendadas para capturar
- Vista de noticias con artículos en español.
- Interfaz de creación/edición de noticia custom.
- Selector de fecha `ion-datetime` en la pantalla de reservas.
- Mapa de senderos con marcador y botón de centrar ubicación.
- Card de foto capturada en el módulo de registro de campo.

> Puedes tomar estas capturas con `ionic serve` o desde un dispositivo/emulador. Añade la imagen y una breve descripción de cada pantalla.

---

## Anexo D: Manual de usuario

### Instalación
1. Clonar el repositorio: `git clone <url>`.
2. Entrar a la carpeta: `cd ecoaventura`.
3. Instalar dependencias: `npm install`.
4. Ejecutar en desarrollo: `ionic serve`.
5. Abrir el navegador en `http://localhost:8100`.

### Cómo usar la app
1. **Inicio / Noticias**: Ver noticias ecológicas en español. Puedes ver título, resumen y fecha de cada noticia.
2. **Agregar noticia custom**: Presiona `+ Agregar noticia`, completa título, resumen y opcionalmente imagen, luego guarda.
3. **Reservas**: Selecciona una fecha en el calendario y confirma la reserva.
4. **Senderos**: Abre el mapa y presiona el botón de ubicación para centrarte en el sendero.
5. **Multimedia y registro de campo**: Toca `Fotografiar` para capturar una imagen; la app guarda la foto y la muestra en la tarjeta.
6. **Compartir ubicación**: Usa el botón de compartir en el mapa para enviar tu ubicación actual.

### Recomendaciones de uso
- Usa la app con conexión para cargar noticias; algunas funciones pueden quedar offline si no hay conexión.
- Si la foto capturada no se ve, actualiza el navegador o recarga la pantalla.
- Para eliminar una foto guardada, toca `Borrar foto`.

---

## Anexo E: Actas de reuniones del equipo

### Reunión 1 — 10/07/2026
- Asistentes: nombres, nombres, nombres.
- Acuerdos:
  - Definir alcance y módulos de la app.
  - Repartir responsabilidades: noticias, reservas, mapas y multimedia.
  - Iniciar el documento técnico y la estructura del proyecto.

### Reunión 2 — 12/07/2026
- Asistentes: nombres, nombres, nombres.
- Acuerdos:
  - Implementar el consumo de noticias en español.
  - Configurar `@ionic/storage-angular` para persistencia local.
  - Probar el mapa Leaflet y la geolocalización.

### Reunión 3 — 14/07/2026
- Asistentes: nombres, nombres, nombres.
- Acuerdos:
  - Ajustar diseño responsivo y modo oscuro.
  - Generar archivo final del documento técnico.
  - Preparar el guion de presentación y el entregable en Word/PDF.

---

> Estos anexos se pueden insertar directamente en el documento de entrega y completar con diagramas y capturas reales.