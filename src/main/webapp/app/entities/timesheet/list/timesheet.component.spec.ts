import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { TimesheetService } from '../service/timesheet.service';

import { TimesheetComponent } from './timesheet.component';

describe('Timesheet Management Component', () => {
  let comp: TimesheetComponent;
  let fixture: ComponentFixture<TimesheetComponent>;
  let service: TimesheetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [TimesheetComponent],
    })
      .overrideTemplate(TimesheetComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(TimesheetService);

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
    expect(comp.timesheets?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });
});
