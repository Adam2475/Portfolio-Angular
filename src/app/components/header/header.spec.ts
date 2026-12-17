import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideAnimations } from '@angular/platform-browser/animations';
import { Router, provideRouter } from '@angular/router';
import { TranslateService, provideTranslateService } from '@ngx-translate/core';
import { Header } from './header';

@Component({ template: '' })
class NavigationTestPage {}

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [
        provideAnimations(),
        provideRouter([{ path: 'about', component: NavigationTestPage }]),
        provideTranslateService()
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link the brand to the homepage', () => {
    const brandLink = fixture.nativeElement.querySelector('.navbar-brand') as HTMLAnchorElement;

    expect(brandLink.getAttribute('href')).toBe('/');
  });

  it('should link to the services page', () => {
    const servicesLink = fixture.nativeElement.querySelector('a[routerLink="/services"]') as HTMLAnchorElement;

    expect(servicesLink.getAttribute('href')).toBe('/services');
  });

  it('should collapse the menu after navigation', async () => {
    component.isCollapsed = false;

    await TestBed.inject(Router).navigateByUrl('/about');

    expect(component.isCollapsed).toBe(true);
  });

  it('should place the language selector after the navigation links', () => {
    const menu = fixture.nativeElement.querySelector('#navbarSupportedContent') as HTMLElement;
    const navigationLinks = menu.querySelector('.navbar-nav');
    const languageSelector = menu.querySelector('.language-selector');

    expect(navigationLinks?.nextElementSibling).toBe(languageSelector);
  });

  it('should switch languages and update the document language', async () => {
    const selector = fixture.nativeElement.querySelector('#language-select') as HTMLSelectElement;
    const translate = TestBed.inject(TranslateService);
    const initialDocumentLanguage = document.documentElement.lang;

    selector.value = 'it';
    selector.dispatchEvent(new Event('change'));
    await fixture.whenStable();

    expect(translate.currentLang()).toBe('it');
    expect(document.documentElement.lang).toBe('it');
    document.documentElement.lang = initialDocumentLanguage;
  });
});
