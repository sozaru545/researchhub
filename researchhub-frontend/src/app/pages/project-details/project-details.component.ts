import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ProjectService } from '../../services/project.service';
import { ArtifactService } from '../../services/artifact.service';

@Component({
  selector: 'app-project-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './project-details.component.html'
})
export class ProjectDetailsComponent implements OnInit {
  project: any;
  artifacts: any[] = [];
  id = '';

  constructor(
    private route: ActivatedRoute,
    private projectService: ProjectService,
    private artifactService: ArtifactService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id') || '';
    this.projectService.getProjectById(this.id).subscribe((data) => {
      this.project = data;
    });
    this.loadArtifacts();
  }

  loadArtifacts() {
    this.artifactService.getArtifacts(this.id).subscribe((data) => {
      this.artifacts = data;
    });
  }

  deleteArtifact(id: string) {
    this.artifactService.deleteArtifact(id).subscribe(() => this.loadArtifacts());
  }
}
