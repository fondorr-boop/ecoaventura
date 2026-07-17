# DOCUMENTO TÉCNICO — ECOAVENTURA

## 1. Portada + Índice

**Portada**

- Logo: UAPA
- Título del proyecto: `EcoAventura: App Ecológica de Senderos, Noticias y Reservas`
- Asignatura: `Programación de Dispositivos Móviles — ISW-307`
- Integrantes:
  - nombres
  - nombres
  - nombres
- Facilitador: `Joan Manuel Gregorio Pérez`
- Fecha de entrega: `16/07/2026`

**Índice**
- 1. Portada + Índice
- 2. Introducción y Objetivos
- 3. Modelo de Negocio — Canvas
- 4. Arquitectura Técnica
- 5. Diseño de Interfaces
- 6. Desarrollo por Módulos
- 7. Pruebas y Despliegue
- 8. Conclusiones
- 9. Referencias APA
- 10. Anexos

---

## 2. Introducción y Objetivos

### Planteamiento del problema

Los usuarios que buscan turismo ecológico necesitan una aplicación móvil que reúna noticias ambientales, mapas de senderos, reservas de actividades y registro de campo en un solo lugar. La falta de una app local con contenido en español y funciones offline básicas dificulta la planificación de experiencias de ecoturismo y el acceso a información útil durante la ruta.

### Objetivo general

Desarrollar una aplicación móvil que permita a usuarios explorar noticias ecológicas en español, reservar actividades de turismo sostenible, visualizar mapas de senderos y registrar datos de campo con soporte multimedia.

### Objetivos específicos
1. Implementar un módulo de noticias que consuma un feed en español y muestre título, resumen y fecha de cada noticia.
2. Integrar un sistema de reservas con selección de fecha y persistencia local para simular reservaciones.
3. Desarrollar un mapa de senderos con geolocalización y compartición de ubicación.
4. Crear un módulo de multimedia y registro de campo con captura de fotografía y almacenamiento local.
5. Añadir funcionalidad administrativa para crear, editar y eliminar noticias personalizadas.

### Alcance

- Incluye: noticias ecológicas en español, reservas de actividades, mapa de senderos con geolocalización, multimedia, registro de campo y persistencia local.
- No incluye: sistema real de pagos, gestión de usuarios con backend, integración de base de datos remota, notificaciones push avanzadas.

### Público objetivo

- Estudiantes y jóvenes viajeros interesados en ecoturismo.
- Personas que visitan Jarabacoa y buscan actividades al aire libre.
- Usuarios de dispositivos móviles que necesitan información ambiental y rutas de senderos.

---

## 3. Modelo de Negocio — Canvas

### Segmento de clientes
- Estudiantes
- Turistas ecológicos
- Familias y jóvenes viajeros
- Profesionales de turismo sostenible

### Propuesta de valor
- App all-in-one para noticias ambientales, rutas de senderos, reservas y registro de campo.
- Contenido en español y enfocado en ecoturismo local.
- Interfaz moderna, fácil de usar y con funciones offline básicas.

### Canales
- Google Play Store
- App Store
- Página web informativa
- Redes sociales del proyecto

### Relación con el cliente
- Actualizaciones periódicas
- Soporte básico vía contacto
- Feedback de usuarios en encuestas dentro de la app

### Fuentes de ingreso
- Modelo gratuito
- Versiones premium futuras
- Publicidad en la app (posible)
- Alianzas con operadores turísticos

### Recursos clave
- Equipo de desarrollo
- Capacitor + Ionic + Angular
- APIs de noticias y geolocalización
- Hosting para backend futuro

### Actividades clave
- Desarrollo front-end con Ionic
- Consumo de APIs
- Pruebas en navegador y dispositivos
- Mantenimiento y mejoras

### Socios clave
- UAPA
- Proveedores de APIs de noticias
- Capacitor / Ionic
- Potenciales operadores turísticos locales

### Estructura de costos
- Desarrollo de la app
- Sistema de almacenamiento local
- Pruebas de emulador y dispositivos
- Mantenimiento futuro

---

## 4. Arquitectura Técnica

### Diagrama de arquitectura
- Vista: Páginas `tab1`, `tab2`, `tab3`, `tab4`, `tab5`
- Componente: UI de Ionic + Angular
- Servicio: `HttpClient`, `Storage`, `Geolocation`, `Camera`
- API/Storage: feed RSS → JSON, `@ionic/storage-angular`

### Stack tecnológico
- Ionic 8 / Angular 20
- Capacitor 8
- TypeScript
- Tailwind CSS
- Leaflet
- `@ionic/storage-angular`
- `@capacitor/geolocation`
- `@capacitor/camera`
- `@capacitor/network`

### Plugins Capacitor
| Plugin | Versión | Uso |
|---|---|---|
| `@capacitor/geolocation` | ^8.2.0 | Obtener ubicación GPS |
| `@capacitor/camera` | ^8.2.1 | Capturar foto de campo |
| `@capacitor/network` | ^8.0.1 | Estado de conexión |
| `@ionic/storage-angular` | ^4.0.0 | Guardar noticias personalizadas y foto de registro |

### Estructura de carpetas
- `src/app/`
  - `tab1/` Noticias y dashboard
  - `booking/` Reservas
  - `tab3/` Mapa de senderos
  - `tab4/` Multimedia y registro
  - `tab5/` Perfil / configuraciones
  - `services/` Theme y Auth
  - `app.module.ts`

### Flujo de datos
1. Usuario abre noticias.
2. App invoca `HttpClient` a `api.rss2json.com` con feed de El País.
3. Datos se mapean a modelo `NewsItem`.
4. La UI muestra título, resumen y fecha.
5. Para noticias custom, se usan operaciones CRUD contra `Ionic Storage`.

---

## 5. Diseño de Interfaces

### Wireframes
- Pantalla principal: dashboard con accesos rápidos.
- Noticias: lista de cards con fecha, título y resumen.
- Booking: selector de fecha con `ion-datetime`.
- Senderos: mapa Leaflet y botón de ubicación.
- Multimedia: botones de foto y QR, card de foto capturada.

### Paleta de colores
- Primario: `#2DD4BF` (cyan claro)
- Secundario: `#0F172A` (azul muy oscuro)
- Texto principal: `#F8FAFC`
- Fondo: `#0B1120`
- Error: `#EF4444`

### Guía de estilo
- Tipografía: sans-serif similar a `Inter`
- Tamaños de fuente:
  - Títulos: 20-24 px
  - Subtítulos: 16-18 px
  - Texto normal: 12-14 px
- Bordes redondeados: `rounded-2xl`
- Espaciado: `p-4`, `m-4`, `gap-3`

### Mapa de navegación
- Tab 1: Inicio / Noticias
- Tab 2: Equipaje / Booking
- Tab 3: Senderos / Mapa
- Tab 4: Audioguías / Registro de campo
- Tab 5: Perfil / Admin

### Componentes reutilizables
- Cards de noticia
- Botones primarios
- Cabeceras con iconos
- Tarjetas de estado offline/online

---

## 6. Desarrollo por Módulos

### Módulo 1 — Noticias y Dashboard — Responsable: nombres
**Problema**
El usuario necesita ver noticias ecológicas y contenido actual en español.

**Solución**
Se implementó `tab1` con consumo de RSS en español, lista de noticias y CRUD de noticias custom.

**Código relevante**
```ts
this.http.get<any>(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}&count=10`)
  .subscribe({
    next: (data) => {
      const remoteNews = (data.items || []).map((item: any) => ({
        title: item.title,
        summary: item.description,
        date: new Date(item.pubDate).toLocaleDateString()
      }));
      this.noticias = [...savedNews, ...remoteNews];
    },
    error: () => { this.errorNews = true; }
  });
```

**Decisiones técnicas**
Elegí `@ionic/storage-angular` para persistir noticias custom localmente y `HttpClient` para la API externa.

**Problemas y soluciones**
- Error por endpoint de prueba: se cambió a feed en español.
- Formato `pubDate` se normalizó con `toLocaleDateString()`.

---

### Módulo 2 — Reservas y Booking — Responsable: nombres
**Problema**
El usuario necesita seleccionar fechas de reserva de forma simple.

**Solución**
Se creó `booking.page.html` usando `ion-datetime` con calendario y límite de fechas.

**Código relevante**
```html
<ion-datetime
  presentation="date"
  min="{{ minDate }}"
  max="{{ maxDate }}"
  [(ngModel)]="selectedDate"
></ion-datetime>
```

**Decisiones técnicas**
Se usó `ion-datetime` en vez de inputs nativos para mayor consistencia UI e integración con Ionic.

**Problemas y soluciones**
- Ajustar estilo dark mode en el calendario.
- Guardar datos localmente con `Storage`.

---

### Módulo 3 — Mapas y Registro de Campo — Responsable: nombres
**Problema**
El usuario quiere ubicación de senderos y registrar fotos en campo.

**Solución**
Se desarrolló `tab3` con Leaflet y `tab4` con `Camera` + `Storage`.

**Código relevante**
```ts
const position = await Geolocation.getCurrentPosition();
this.map.setView([lat, lng], 14);
this.marker = L.marker([lat, lng]).addTo(this.map);
```

**Decisiones técnicas**
Se eligió Leaflet porque permite mapas offline básicos con capas personalizadas.

**Problemas y soluciones**
- Inicialización de mapas al entrar en vista.
- Persistencia de la foto usando `this.storage.set('capturedPhoto', image.dataUrl)`.

---

## 7. Pruebas y Despliegue

### Tabla de pruebas
| Módulo | Prueba | Resultado |
|---|---|---|
| Noticias | Cargar noticias en español | Pasó |
| Noticias | Agregar noticia custom | Pasó |
| Booking | Selección de fecha | Pasó |
| Senderos | Centrar ubicación GPS | Pasó |
| Registro | Capturar foto y guardar | Pasó |
| Compartir | Compartir ubicación | Pasó |

### Capturas
- `ionic serve` en navegador
- Pantalla de noticias
- Selector de fecha `ion-datetime`
- Mapa de senderos con marcador
- Card de foto capturada

### Pruebas de navegación
- Validado que todas las pestañas abren correctamente.
- Confirmado que el botón de back funciona en `tab1`.

### Bugs encontrados
- Endpoint de noticias inicial errado → se corrigió a RSS en español.
- `ion-datetime` oscuro necesitaba CSS específico.
- Leaflet requería iconos externos para el marcador.

### Instrucciones de instalación
1. Clonar repositorio.
2. `npm install`
3. `ionic serve`
4. Abrir `http://localhost:8100`

---

## 8. Conclusiones

**Logros**
- La app integra noticias ecológicas, reservas, mapa de senderos y registro de campo.
- Se implementó contenido real en español.
- Se logró persistencia local y UI consistente.

**Lecciones aprendidas**
- Integrar APIs externas exige verificar endpoints antes de programar.
- Ionic + Capacitor facilita el desarrollo multiplataforma.
- Leaflet y geolocalización requieren pruebas en emulador/dispositivo.

**Dificultades**
- Ajustar el modo oscuro de `ion-datetime`.
- Hacer que los endpoints de noticias retornaran datos reales.
- Manejar la persistencia de imágenes capturadas.

**Recomendaciones**
- Añadir backend propio para noticias y reservas reales.
- Implementar notificaciones push.
- Agregar módulos de calificaciones y reseñas.

**Trabajo futuro**
- EcoAventura 2.0 con pagos, catálogo de tours y perfiles avanzados.

---

## 9. Referencias APA

- Ionic Framework. (2025). Ionic Documentation. https://ionicframework.com/docs
- Angular. (2025). Angular Documentation. https://angular.dev
- Capacitor. (2025). Capacitor Documentation. https://capacitorjs.com/docs
- Leaflet. (2024). Leaflet Documentation. https://leafletjs.com
- UAPA. (2026). Universidad Abierta para Adultos. https://uapa.edu.do
- StackOverflow. (2024). Preguntas y respuestas sobre Ionic. https://stackoverflow.com
- MDN Web Docs. (2023). Documentación de Web APIs. https://developer.mozilla.org
- RSS2JSON. (2024). RSS to JSON API. https://rss2json.com
- GitHub. (2025). Ionic Storage Angular. https://github.com/ionic-team/ionic-storage
- News API. (2025). News API Documentation. https://newsapi.org

---

## 10. Anexos

- Anexo A: Diagrama de arquitectura (Draw.io)
- Anexo B: Captura del árbol de carpetas `src/app`
- Anexo C: Código relevante de `tab1.page.ts`, `tab3.page.ts`, `tab4.page.ts`
- Anexo D: Manual de usuario breve
- Anexo E: Acta de reuniones del equipo
