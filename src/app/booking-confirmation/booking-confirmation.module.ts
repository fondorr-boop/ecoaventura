import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BookingConfirmationPageRoutingModule } from './booking-confirmation-routing.module';
import { BookingConfirmationPage } from './booking-confirmation.page';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    BookingConfirmationPageRoutingModule
  ],
  declarations: [BookingConfirmationPage]
})
export class BookingConfirmationPageModule {}
