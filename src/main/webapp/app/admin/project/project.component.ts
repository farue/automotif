import { Component, OnInit } from '@angular/core';
import { ProjectService } from './project.service';
import { TimesheetProject } from '../../services/timesheet/timesheet.model';

@Component({
  selector: 'jhi-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss'],
})
export class ProjectComponent implements OnInit {
  projects: TimesheetProject[] = [];

  constructor(private service: ProjectService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe(projects => (this.projects = projects));
  }
}
