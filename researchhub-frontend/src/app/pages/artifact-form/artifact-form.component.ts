import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ArtifactService } from '../../services/artifact.service';

@Component({
  selector: 'app-artifact-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './artifact-form.component.html'
})
export class ArtifactFormComponent implements OnInit {
  artifactId: string | null = null;
  projectId: string | null = null;
  title = '';
  description = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private artifactService: ArtifactService
  ) {}

  ngOnInit(): void {
    this.artifactId = this.route.snapshot.paramMap.get('id');
    this.projectId = this.route.snapshot.paramMap.get('projectId');
  }

  saveArtifact() {
    const payload = {
      title: this.title,
      description: this.description,
      projectId: this.projectId
    };

    if (this.artifactId) {
      this.artifactService.updateArtifact(this.artifactId, payload).subscribe(() => {
        this.router.navigate(['/projects']);
      });
    } else {
      this.artifactService.createArtifact(payload).subscribe(() => {
        this.router.navigate(['/projects', this.projectId]);
      });
    }
  }
}