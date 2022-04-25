import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { TimesheetTaskService } from '../service/timesheet-task.service';

import { TimesheetTaskComponent } from './timesheet-task.component';

describe('TimesheetTask Management Component', () => {
  let comp: TimesheetTaskComponent;
  let fixture: ComponentFixture<TimesheetTaskComponent>;
  let service: TimesheetTaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [TimesheetTaskComponent],
    })
      .overrideTemplate(TimesheetTaskComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetTaskComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(TimesheetTaskService);

    const headers = new HttpHeaders();
    jest.spyOn(service, 'query').mockReturnValue(
      of(
        new HttpResponse({
          body: [{ id: 123 }],
          headers,
        })
      )
    );
  });

  it('Should call load all on init', () => {
    // WHEN
    comp.ngOnInit();

    // THEN
    expect(service.query).toHaveBeenCalled();
    expect(comp.timesheetTasks?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });
});
