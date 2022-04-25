import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TimesheetProjectMemberDetailComponent } from './timesheet-project-member-detail.component';

describe('TimesheetProjectMember Management Detail Component', () => {
  let comp: TimesheetProjectMemberDetailComponent;
  let fixture: ComponentFixture<TimesheetProjectMemberDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimesheetProjectMemberDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ timesheetProjectMember: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(TimesheetProjectMemberDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(TimesheetProjectMemberDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load timesheetProjectMember on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.timesheetProjectMember).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
