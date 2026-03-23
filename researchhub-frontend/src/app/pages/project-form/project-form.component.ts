import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProjectService } from '../../services/project.service';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './project-form.component.html'
})
export class ProjectFormComponent implements OnInit {
  projectId: string | null = null;
  title = '';
  description = '';
  researchField = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private projectService: ProjectService
  ) {}

  ngOnInit(): void {
    this.projectId = this.route.snapshot.paramMap.get('id');
    if (this.projectId) {
      this.projectService.getProjectById(this.projectId).subscribe((project) => {
        this.title = project.title;
        this.description = project.description;
        this.researchField = project.researchField;
      });
    }
  }

  saveProject() {
    const payload = {
      title: this.title,
      description: this.description,
      researchField: this.researchField
    };

    if (this.projectId) {
      this.projectService.updateProject(this.projectId, payload).subscribe(() => {
        this.router.navigate(['/projects']);
      });
    } else {
      this.projectService.createProject(payload).subscribe(() => {
        this.router.navigate(['/projects']);
      });
    }
  }
}