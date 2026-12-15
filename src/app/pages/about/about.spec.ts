import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

import { About } from './about';

describe('About', () => {
  let component: About;
  let fixture: ComponentFixture<About>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
      providers: [provideRouter([]), provideTranslateService()]
    })
    .compileComponents();

    const translate = TestBed.inject(TranslateService);
    await firstValueFrom(translate.use('en'));
    translate.setTranslation('en', {
      ABOUT: {
        TITLE: "Hello, I'm Adam.",
        TECHNOLOGIES: 'Technologies I work with'
      }
    }, true);

    fixture = TestBed.createComponent(About);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the about content and technology groups', () => {
    const page = fixture.nativeElement as HTMLElement;

    expect(page.querySelector('h1')?.textContent).toContain("Hello, I'm Adam.");
    expect(page.textContent).toContain('Technologies I work with');
    expect(page.textContent).toContain('Angular');
    expect(page.textContent).toContain('C++');
  });
});
