import { Component, OnInit } from '@angular/core';
import { TaskService } from './task.service';
import { TimesheetTask } from '../../services/timesheet/timesheet.model';

@Component({
  selector: 'jhi-task',
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.scss'],
})
export class TaskComponent implements OnInit {
  tasks: TimesheetTask[] = [];

  constructor(private service: TaskService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe(tasks => (this.tasks = tasks));
  }
}
