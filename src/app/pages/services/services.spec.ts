import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';
import { Services } from './services';

describe('Services', () => {
  let fixture: ComponentFixture<Services>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Services],
      providers: [provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(Services);
    await fixture.whenStable();
  });

  it('should render the three service cards', () => {
    expect(fixture.nativeElement.querySelectorAll('.service-card')).toHaveLength(3);
  });
});
