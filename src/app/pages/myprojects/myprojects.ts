import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ProjectCard } from '../../components/project-card/project-card';
import { Project } from '../../models/project/project.model';

@Component({
  selector: 'app-my-projects',
  imports: [NgFor, ProjectCard, TranslatePipe],
  templateUrl: './myprojects.html',
  styleUrl: './myprojects.css',
})
export class MyProjects {
  projects: Project[] = [
    {
      id: 1,
      title: 'Minishell',
      description: 'A replica of the bash shell written in C.',
      imageUrl: './minishell.png',
      link: 'https://adam2475.github.io/Minishell-v86-Deploy/',
    },
  ];
}
