import { Component, OnInit } from '@angular/core';
import { TimesheetService } from './timesheet.service';
import { Timesheet } from '../../services/timesheet/timesheet.model';

@Component({
  selector: 'jhi-timesheet',
  templateUrl: './timesheet.component.html',
  styleUrls: ['./timesheet.component.scss'],
})
export class TimesheetComponent implements OnInit {
  timesheets: Timesheet[] = [];

  constructor(private service: TimesheetService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe(timesheets => (this.timesheets = timesheets));
  }
}
