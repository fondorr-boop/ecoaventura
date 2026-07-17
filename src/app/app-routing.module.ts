import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./splash-screen/splash-screen.module').then(m => m.SplashScreenPageModule),
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then(m => m.LoginPageModule)
  },
  {
    path: 'register',
    loadChildren: () => import('./register/register.module').then(m => m.RegisterPageModule)
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminPageModule),
    canActivate: [authGuard, adminGuard]
  },
  {
    path: 'villas',
    loadChildren: () => import('./villas/villas.module').then(m => m.VillasPageModule)
  },
  {
    path: 'villa/:id',
    loadChildren: () => import('./villa-detail/villa-detail.module').then(m => m.VillaDetailPageModule)
  },
  {
    path: 'excursion/:id',
    loadChildren: () => import('./excursion-detail/excursion-detail.module').then(m => m.ExcursionDetailPageModule)
  },
  {
    path: 'booking',
    loadChildren: () => import('./booking/booking.module').then(m => m.BookingPageModule)
  },
  {
    path: 'confirmation',
    loadChildren: () => import('./booking-confirmation/booking-confirmation.module').then(m => m.BookingConfirmationPageModule)
  },
  {
    path: '',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule),
    canActivate: [authGuard]
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
