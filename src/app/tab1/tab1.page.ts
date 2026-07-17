import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { IonContent } from '@ionic/angular';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Storage } from '@ionic/storage-angular';
import { ThemeService } from '../services/theme.service';
import { AuthService, AppUser } from '../services/auth.service';

interface Activity {
  id: string;
  title: string;
  image: string;
  price: number;
  rating: number;
  reviews: number;
  tag?: string;
}

interface NewsItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  image?: string;
  source: 'remote' | 'custom';
}

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {
  @ViewChild(IonContent) content!: IonContent;

  noticias: NewsItem[] = [];
  loadingNews = true;
  errorNews = false;
  showNews = false;
  editingNews = false;
  selectedNews: NewsItem | null = null;
  newsTitle = '';
  newsSummary = '';
  newsImage: string | null = null;
  isAdmin = false;

  userName = 'Aventurero';
  userInitials = 'AV';

  featuredActivity: Activity = {
    id: 'rafting-camu',
    title: 'Rafting en el Río Camú',
    image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=800',
    price: 300,
    rating: 4.9,
    reviews: 128,
    tag: 'Destacado',
  };

  popularActivities: Activity[] = [
    {
      id: 'rafting-camu',
      title: 'Rafting Río Camú',
      image: 'https://images.unsplash.com/photo-1530866495561-507c9faab2ed?w=400',
      price: 300,
      rating: 4.9,
      reviews: 128,
      tag: 'Más Vendido',
    },
    {
      id: 'zipline',
      title: 'Zipline Aventura',
      image: 'https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?w=400',
      price: 180,
      rating: 4.7,
      reviews: 89,
      tag: 'Popular',
    },
    {
      id: 'senderismo',
      title: 'Senderismo Pico Duarte',
      image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=400',
      price: 220,
      rating: 4.8,
      reviews: 156,
      tag: 'Nuevo',
    },
  ];

  private http = inject(HttpClient);
  private router = inject(Router);
  private storage = inject(Storage);
  private auth = inject(AuthService);
  public themeService = inject(ThemeService);

  async ngOnInit() {
    await this.storage.create();
    await this.cargarUsuario();
    await this.cargarNoticias();
  }

  async cargarUsuario() {
    const user = await this.auth.getCurrentUser();
    if (user && user.nombre) {
      this.userName = user.nombre;
      this.isAdmin = user.role === 'admin';
      const parts = user.nombre.trim().split(/\s+/);
      if (parts.length > 1) {
        this.userInitials = (parts[0][0] + parts[1][0]).toUpperCase();
      } else {
        this.userInitials = user.nombre.slice(0, 2).toUpperCase();
      }
    }
  }

  async cargarNoticias(event?: any) {
    this.loadingNews = !event;
    this.errorNews = false;
    
    const savedNews = await this.loadSavedNews();
    const rssUrl = encodeURIComponent('https://elpais.com/rss/elpais/portada.xml');
    this.http.get<any>(`https://api.rss2json.com/v1/api.json?rss_url=${rssUrl}&count=10`).subscribe({
      next: (data) => {
        const remoteNews = (data.items || []).map((item: any, index: number) => ({
          id: `remote-${item.guid || index}`,
          title: item.title,
          summary: item.description || item.content || '',
          date: item.pubDate ? new Date(item.pubDate).toLocaleDateString() : new Date().toLocaleDateString(),
          source: 'remote' as const
        }));
        this.noticias = [...savedNews, ...remoteNews];
        this.loadingNews = false;
        if (event) {
          event.target.complete();
        }
      },
      error: async (err) => {
        this.errorNews = true;
        this.loadingNews = false;
        this.noticias = savedNews;
        if (event) {
          event.target.complete();
        }
      }
    });
  }

  async logout() {
    await this.storage.remove('usuarioActivo');
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  async loadSavedNews(): Promise<NewsItem[]> {
    const saved = (await this.storage.get('customNews')) || [];
    return (saved as any[]).map(item => ({
      id: item.id,
      title: item.title,
      summary: item.summary,
      date: item.date,
      image: item.image,
      source: 'custom' as const
    }));
  }

  async saveCustomNews(news: NewsItem[]) {
    await this.storage.set('customNews', news.map(item => ({
      id: item.id,
      title: item.title,
      summary: item.summary,
      date: item.date,
      image: item.image
    })));
  }

  newArticle() {
    this.editingNews = true;
    this.selectedNews = null;
    this.newsTitle = '';
    this.newsSummary = '';
    this.newsImage = null;
  }

  editArticle(noticia: NewsItem) {
    if (noticia.source !== 'custom') {
      return;
    }
    this.editingNews = true;
    this.selectedNews = noticia;
    this.newsTitle = noticia.title;
    this.newsSummary = noticia.summary;
    this.newsImage = noticia.image || null;
  }

  async saveArticle() {
    if (!this.newsTitle.trim() || !this.newsSummary.trim()) {
      return;
    }
    const saved = await this.loadSavedNews();
    const imageValue = this.newsImage || this.selectedNews?.image || null;
    if (this.selectedNews) {
      const index = saved.findIndex(item => item.id === this.selectedNews?.id);
      if (index >= 0) {
        saved[index] = {
          ...saved[index],
          title: this.newsTitle,
          summary: this.newsSummary,
          image: imageValue || undefined,
          date: new Date().toLocaleDateString(),
          source: 'custom'
        };
      }
    } else {
      saved.unshift({
        id: `custom-${Date.now()}`,
        title: this.newsTitle,
        summary: this.newsSummary,
        image: imageValue || undefined,
        date: new Date().toLocaleDateString(),
        source: 'custom'
      });
    }
    await this.saveCustomNews(saved);
    this.editingNews = false;
    this.selectedNews = null;
    this.newsTitle = '';
    this.newsSummary = '';
    this.newsImage = null;
    await this.cargarNoticias();
  }

  cancelEdit() {
    this.editingNews = false;
    this.selectedNews = null;
    this.newsTitle = '';
    this.newsSummary = '';
    this.newsImage = null;
  }

  onNewsImageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      this.newsImage = null;
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.newsImage = reader.result as string;
    };
    reader.readAsDataURL(file);
  }

  async deleteArticle(noticia: NewsItem) {
    if (noticia.source !== 'custom') {
      return;
    }
    const saved = await this.loadSavedNews();
    const filtered = saved.filter(item => item.id !== noticia.id);
    await this.saveCustomNews(filtered);
    if (this.selectedNews?.id === noticia.id) {
      this.cancelEdit();
    }
    await this.cargarNoticias();
  }

  navigateToActivity(id: string) {
    this.router.navigateByUrl(`/excursion/${id}`);
  }

  navigateTo(path: string) {
    this.router.navigateByUrl(path);
  }

  async toggleNewsView(show: boolean) {
    this.showNews = show;
    if (show && this.content) {
      await this.content.scrollToTop(300);
    }
  }
}
