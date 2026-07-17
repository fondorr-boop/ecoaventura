import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { VillaDetailPage } from './villa-detail.page';

const routes: Routes = [
  {
    path: '',
    component: VillaDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VillaDetailPageRoutingModule {}
