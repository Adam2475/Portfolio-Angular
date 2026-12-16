import { DOCUMENT } from '@angular/common';
import { Component, afterNextRender, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
// import { ProjectCard } from './components/project-card/project-card';

@Component({
  selector: 'app-root',
  host: {
    '(window:scroll)': 'updateCanvasBackground()',
    '(window:resize)': 'updateCanvasBackground()'
  },
  imports: [RouterOutlet, Header, Footer, TooltipModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('portfolio');
  private readonly document = inject(DOCUMENT);

  constructor() {
    afterNextRender(() => this.updateCanvasBackground());
  }

  updateCanvasBackground(): void {
    const scrollingElement = this.document.scrollingElement ?? this.document.documentElement;

    const isAtBottom =
      scrollingElement.scrollTop > 0 &&
      scrollingElement.scrollTop + scrollingElement.clientHeight >= scrollingElement.scrollHeight - 2;

    this.document.documentElement.classList.toggle('at-page-bottom', isAtBottom);
  }

  onRouteActivate(): void {
    this.document.defaultView?.requestAnimationFrame(() => this.updateCanvasBackground());
  }
}
