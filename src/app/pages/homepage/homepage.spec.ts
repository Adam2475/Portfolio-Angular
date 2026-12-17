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
        MY_SKILLS: 'My Skills',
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

  it('should group the skills icons into their categories', () => {
    const categories = Array.from(
      fixture.nativeElement.querySelectorAll('.skills-section .skill-category')
    ) as HTMLElement[];

    expect(categories).toHaveLength(3);
    expect(categories.map(category => category.querySelectorAll('ul > li').length)).toEqual([
      5,
      4,
      2
    ]);
  });

  it('should link the projects, about, and contacts cards to their destinations', () => {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('#links-section a')
    ) as HTMLAnchorElement[];

    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/myprojects',
      '/about',
      '/contacts'
    ]);
  });

  it('should separate the skills section and style its title', () => {
    const divider = fixture.nativeElement.querySelector('.skills-divider');
    const title = fixture.nativeElement.querySelector('.skills-title');

    expect(divider?.nextElementSibling?.classList.contains('skills-section')).toBe(true);
    expect(divider?.classList.contains('w-25')).toBe(true);
    expect(title?.classList.contains('font-monospace')).toBe(true);
    expect(title?.textContent?.trim()).toBe('My Skills:');
  });
});
