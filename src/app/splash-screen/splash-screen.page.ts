import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash-screen',
  templateUrl: './splash-screen.page.html',
  standalone: false
})
export class SplashScreenPage implements OnInit {
  private router = inject(Router);

  ngOnInit() {
    console.log('SplashScreen: Mounted, starting 3s timer');
    setTimeout(() => {
      console.log('SplashScreen: Timer finished, redirecting to /login');
      this.router.navigateByUrl('/login', { replaceUrl: true });
    }, 3000);
  }
}
