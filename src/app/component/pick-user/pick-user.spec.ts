import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickUser } from './pick-user';

describe('PickUser', () => {
  let component: PickUser;
  let fixture: ComponentFixture<PickUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PickUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PickUser);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
