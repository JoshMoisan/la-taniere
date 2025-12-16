import { Component } from '@angular/core';
import { userInfo } from '../../models/index';
// import { SharedModule } from '../../shared/shared.module';
import { CarouselModule } from 'primeng/carousel';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { NgStyle } from '@angular/common';

@Component({
	selector: 'app-pick-user',
	imports: [CarouselModule, ButtonModule, TagModule, NgStyle],
	templateUrl: './pick-user.html',
	styleUrl: './pick-user.sass',
})
export class PickUser {

	public homies: userInfo[] = [];
	public responsiveOptions: any[] = [];

	ngOninit() {
		this.responsiveOptions = [
			{
				breakpoint: '1400px',
				numVisible: 2,
				numScroll: 1
			},
			{
				breakpoint: '1199px',
				numVisible: 3,
				numScroll: 1
			},
			{
				breakpoint: '767px',
				numVisible: 2,
				numScroll: 1
			},
			{
				breakpoint: '575px',
				numVisible: 1,
				numScroll: 1
			}
		];
		this.homies = [
			{ name: 'Alice', nickName: 'jack1' },
			{ name: 'Bob', nickName: 'jack2' },
			{ name: 'Charlie', nickName: 'jack3' },
			{ name: 'Diana', nickName: 'jack4' }];
	}
}
