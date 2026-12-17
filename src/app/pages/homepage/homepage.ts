import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { faGithub } from '@fortawesome/free-brands-svg-icons';  
import { faLinkedin } from '@fortawesome/free-brands-svg-icons';  
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons';
import { faCss3Alt } from '@fortawesome/free-brands-svg-icons';
import { faJs } from '@fortawesome/free-brands-svg-icons';
import { faPhp } from '@fortawesome/free-brands-svg-icons';
import { faDocker, faGitAlt, faLinux } from '@fortawesome/free-brands-svg-icons';
import { faGraduationCap } from '@fortawesome/free-solid-svg-icons';
// import { faProjectDiagram } from '@fortawesome/free-solid-svg-icons';
import { faBriefcase } from '@fortawesome/free-solid-svg-icons';
import { faAngular } from '@fortawesome/free-brands-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';
// import { faMySql } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faAddressBook } from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-homepage',
  imports: [FontAwesomeModule, TooltipModule, RouterLink, TranslatePipe],
  templateUrl: './homepage.html',
  styleUrls: ['./homepage.css'],
})
export class Homepage
{
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faInstagram = faInstagram;
  faHtml5 = faHtml5;
  faCss3Alt = faCss3Alt;
  faJs = faJs;
  faGitAlt = faGitAlt;
  faLinux = faLinux;
  faDocker = faDocker;
  faAngular = faAngular;
  faPhp = faPhp;
  faGraduationCap = faGraduationCap;
  faAddressBook = faAddressBook;
  // faProjectDiagram = faProjectDiagram;
  faBriefcase = faBriefcase;
  faEnvelope = faEnvelope;
  faUser = faUser;
  // faMySql = faMySql;
}
