import { Routes } from '@angular/router';
import { Homepage } from './pages/homepage/homepage';
import { About } from './pages/about/about';
import { Contacts } from './pages/contacts/contacts';
import { MyProjects } from './pages/myprojects/myprojects';
import { Services } from './pages/services/services';

export const routes: Routes = [
    {path: '', component: Homepage},
    {path: 'myprojects', component: MyProjects},
    {path: 'about', component: About},
    {path: 'services', component: Services},
    {path: 'contacts', component: Contacts}
];
