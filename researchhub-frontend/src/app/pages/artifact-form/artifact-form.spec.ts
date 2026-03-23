import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtifactForm } from './artifact-form';

describe('ArtifactForm', () => {
  let component: ArtifactForm;
  let fixture: ComponentFixture<ArtifactForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArtifactForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtifactForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
