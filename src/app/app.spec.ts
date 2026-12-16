import { TestBed } from '@angular/core/testing';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideAnimations(), provideRouter([]), provideTranslateService()]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the application shell', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).not.toBeNull();
    expect(compiled.querySelector('app-footer')).not.toBeNull();
  });

  it('should switch the canvas color only after reaching the page bottom', () => {
    const fixture = TestBed.createComponent(App);
    const scrollingElement = document.scrollingElement ?? document.documentElement;

    const scrollHeightDescriptor = Object.getOwnPropertyDescriptor(scrollingElement, 'scrollHeight');
    const clientHeightDescriptor = Object.getOwnPropertyDescriptor(scrollingElement, 'clientHeight');
    Object.defineProperty(scrollingElement, 'scrollHeight', { configurable: true, value: 1000 });
    Object.defineProperty(scrollingElement, 'clientHeight', { configurable: true, value: 500 });

    try {
      scrollingElement.scrollTop = 0;
      fixture.componentInstance.updateCanvasBackground();
      expect(document.documentElement.classList.contains('at-page-bottom')).toBe(false);

      scrollingElement.scrollTop = 498;
      fixture.componentInstance.updateCanvasBackground();
      expect(document.documentElement.classList.contains('at-page-bottom')).toBe(true);

      scrollingElement.scrollTop = 0;
      fixture.componentInstance.updateCanvasBackground();
      expect(document.documentElement.classList.contains('at-page-bottom')).toBe(false);
    } finally {
      if (scrollHeightDescriptor) {
        Object.defineProperty(scrollingElement, 'scrollHeight', scrollHeightDescriptor);
      } else {
        Reflect.deleteProperty(scrollingElement, 'scrollHeight');
      }

      if (clientHeightDescriptor) {
        Object.defineProperty(scrollingElement, 'clientHeight', clientHeightDescriptor);
      } else {
        Reflect.deleteProperty(scrollingElement, 'clientHeight');
      }

      document.documentElement.classList.remove('at-page-bottom');
    }
  });
});
