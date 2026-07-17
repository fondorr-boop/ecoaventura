import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { VillaDetailPageRoutingModule } from './villa-detail-routing.module';
import { VillaDetailPage } from './villa-detail.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    VillaDetailPageRoutingModule
  ],
  declarations: [VillaDetailPage]
})
export class VillaDetailPageModule {}
