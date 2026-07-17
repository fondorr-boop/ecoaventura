import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SplashScreenPageRoutingModule } from './splash-screen-routing.module';
import { SplashScreenPage } from './splash-screen.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    SplashScreenPageRoutingModule
  ],
  declarations: [SplashScreenPage]
})
export class SplashScreenPageModule {}
