import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { TimesheetTimerService } from '../service/timesheet-timer.service';

import { TimesheetTimerComponent } from './timesheet-timer.component';

describe('TimesheetTimer Management Component', () => {
  let comp: TimesheetTimerComponent;
  let fixture: ComponentFixture<TimesheetTimerComponent>;
  let service: TimesheetTimerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [TimesheetTimerComponent],
    })
      .overrideTemplate(TimesheetTimerComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetTimerComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(TimesheetTimerService);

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
    expect(comp.timesheetTimers?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });
});
