import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RestGap } from './rest-gap';

describe('RestGap', () => {
  let component: RestGap;
  let fixture: ComponentFixture<RestGap>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RestGap],
    }).compileComponents();

    fixture = TestBed.createComponent(RestGap);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
