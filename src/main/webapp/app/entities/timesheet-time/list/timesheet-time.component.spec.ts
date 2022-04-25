import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { TimesheetTimeService } from '../service/timesheet-time.service';

import { TimesheetTimeComponent } from './timesheet-time.component';

describe('TimesheetTime Management Component', () => {
  let comp: TimesheetTimeComponent;
  let fixture: ComponentFixture<TimesheetTimeComponent>;
  let service: TimesheetTimeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [TimesheetTimeComponent],
    })
      .overrideTemplate(TimesheetTimeComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetTimeComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(TimesheetTimeService);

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
    expect(comp.timesheetTimes?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });
});
