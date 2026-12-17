import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faGithub, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-contacts',
  imports: [FontAwesomeModule, TranslatePipe],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {
  faGithub = faGithub;
  faLinkedin = faLinkedin;
  faInstagram = faInstagram;
}
