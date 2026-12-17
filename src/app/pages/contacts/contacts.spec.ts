import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideTranslateService } from '@ngx-translate/core';

import { Contacts } from './contacts';

describe('Contacts', () => {
  let component: Contacts;
  let fixture: ComponentFixture<Contacts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contacts],
      providers: [provideTranslateService()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Contacts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render links to the social profiles', () => {
    const links = Array.from(
      fixture.nativeElement.querySelectorAll('.contact-links a')
    ) as HTMLAnchorElement[];

    expect(links.map(link => link.getAttribute('href'))).toEqual([
      'https://github.com/Adam2475',
      'https://www.linkedin.com/in/adam-passaretti/',
      'https://www.instagram.com/adam_24_dev/'
    ]);
  });
});
