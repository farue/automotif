import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TimesheetProjectDetailComponent } from './timesheet-project-detail.component';

describe('TimesheetProject Management Detail Component', () => {
  let comp: TimesheetProjectDetailComponent;
  let fixture: ComponentFixture<TimesheetProjectDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimesheetProjectDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ timesheetProject: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(TimesheetProjectDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(TimesheetProjectDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load timesheetProject on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.timesheetProject).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
