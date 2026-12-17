import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideTranslateService } from '@ngx-translate/core';
import { MyProjects } from './myprojects';

describe('MyProjects', () => {
  let fixture: ComponentFixture<MyProjects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyProjects],
      providers: [provideRouter([]), provideTranslateService()],
    }).compileComponents();

    fixture = TestBed.createComponent(MyProjects);
    await fixture.whenStable();
  });

  it('should render the Minishell project card', () => {
    const projectCard = fixture.nativeElement.querySelector('.project-card') as HTMLAnchorElement;

    expect(projectCard).toBeTruthy();
    expect(projectCard.getAttribute('href')).toBe('https://adam2475.github.io/Minishell-v86-Deploy/');
    expect(projectCard.textContent).toContain('Minishell');
  });
});
