import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { TimesheetProjectService } from '../service/timesheet-project.service';

import { TimesheetProjectComponent } from './timesheet-project.component';

describe('TimesheetProject Management Component', () => {
  let comp: TimesheetProjectComponent;
  let fixture: ComponentFixture<TimesheetProjectComponent>;
  let service: TimesheetProjectService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [TimesheetProjectComponent],
    })
      .overrideTemplate(TimesheetProjectComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetProjectComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(TimesheetProjectService);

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
    expect(comp.timesheetProjects?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });
});
