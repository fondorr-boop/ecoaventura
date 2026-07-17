import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { VillasPageRoutingModule } from './villas-routing.module';
import { VillasPage } from './villas.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    VillasPageRoutingModule
  ],
  declarations: [VillasPage]
})
export class VillasPageModule {}
