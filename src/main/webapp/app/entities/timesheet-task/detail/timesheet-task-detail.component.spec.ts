import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TimesheetTaskDetailComponent } from './timesheet-task-detail.component';

describe('TimesheetTask Management Detail Component', () => {
  let comp: TimesheetTaskDetailComponent;
  let fixture: ComponentFixture<TimesheetTaskDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimesheetTaskDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ timesheetTask: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(TimesheetTaskDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(TimesheetTaskDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load timesheetTask on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.timesheetTask).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
