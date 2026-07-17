import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ExcursionDetailPageRoutingModule } from './excursion-detail-routing.module';
import { ExcursionDetailPage } from './excursion-detail.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    ExcursionDetailPageRoutingModule
  ],
  declarations: [ExcursionDetailPage]
})
export class ExcursionDetailPageModule {}
