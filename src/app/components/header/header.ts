import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown'
import { CollapseDirective } from 'ngx-bootstrap/collapse';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { RouterModule } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  imports: [BsDropdownModule, CollapseDirective, CollapseModule, RouterModule, TranslatePipe],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header {
  public isCollapsed : boolean = true;
  protected readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  constructor(private elementRef: ElementRef) {}

  changeLanguage(event: Event): void {
    const target = event.target;
    if (!(target instanceof HTMLSelectElement)) {
      return;
    }

    const language = target.value;
    if (language !== 'en' && language !== 'it') {
      return;
    }

    this.document.documentElement.lang = language;
    this.translate.use(language);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isCollapsed = true;
    }
  }
}
