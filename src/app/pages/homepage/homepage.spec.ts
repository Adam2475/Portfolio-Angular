import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { Homepage } from './homepage';

describe('Homepage', () => {
  let component: Homepage;
  let fixture: ComponentFixture<Homepage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Homepage],
      providers: [provideRouter([]), provideTranslateService()]
    })
    .compileComponents();

    const translate = TestBed.inject(TranslateService);
    await firstValueFrom(translate.use('en'));
    translate.setTranslation('en', {
      HOME: {
        DEVOPS_TOOLS: 'DevOps and tools'
      }
    }, true);

    fixture = TestBed.createComponent(Homepage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render DevOps and tools icons', () => {
    const icons = fixture.nativeElement.querySelectorAll(
      '[aria-label="DevOps and tools"] [data-tooltip]'
    );

    expect(Array.from(icons, (icon: Element) => icon.getAttribute('data-tooltip'))).toEqual([
      'Git',
      'Docker'
    ]);
  });
});
