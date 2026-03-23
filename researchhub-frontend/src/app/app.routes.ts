import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProjectsComponent } from './pages/projects/projects.component';
import { ProjectFormComponent } from './pages/project-form/project-form.component';
import { ProjectDetailsComponent } from './pages/project-details/project-details.component';
import { ArtifactFormComponent } from './pages/artifact-form/artifact-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'projects', component: ProjectsComponent, canActivate: [authGuard] },
  { path: 'projects/new', component: ProjectFormComponent, canActivate: [authGuard] },
  { path: 'projects/:id', component: ProjectDetailsComponent, canActivate: [authGuard] },
  { path: 'projects/edit/:id', component: ProjectFormComponent, canActivate: [authGuard] },
  { path: 'artifacts/new/:projectId', component: ArtifactFormComponent, canActivate: [authGuard] },
  { path: 'artifacts/edit/:id', component: ArtifactFormComponent, canActivate: [authGuard] }
];