import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CarouselModule } from 'primeng/carousel';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CarouselModule,
    ButtonModule,
    TagModule
  ],
  exports: [
    CommonModule,
    CarouselModule,
    ButtonModule,
    TagModule
  ]
})

export class SharedModule {}