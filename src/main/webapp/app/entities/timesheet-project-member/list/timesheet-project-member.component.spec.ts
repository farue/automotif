import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { of } from 'rxjs';

import { TimesheetProjectMemberService } from '../service/timesheet-project-member.service';

import { TimesheetProjectMemberComponent } from './timesheet-project-member.component';

describe('TimesheetProjectMember Management Component', () => {
  let comp: TimesheetProjectMemberComponent;
  let fixture: ComponentFixture<TimesheetProjectMemberComponent>;
  let service: TimesheetProjectMemberService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [TimesheetProjectMemberComponent],
    })
      .overrideTemplate(TimesheetProjectMemberComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetProjectMemberComponent);
    comp = fixture.componentInstance;
    service = TestBed.inject(TimesheetProjectMemberService);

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
    expect(comp.timesheetProjectMembers?.[0]).toEqual(expect.objectContaining({ id: 123 }));
  });
});
