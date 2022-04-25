import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TimesheetTimerDetailComponent } from './timesheet-timer-detail.component';

describe('TimesheetTimer Management Detail Component', () => {
  let comp: TimesheetTimerDetailComponent;
  let fixture: ComponentFixture<TimesheetTimerDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimesheetTimerDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ timesheetTimer: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(TimesheetTimerDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(TimesheetTimerDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load timesheetTimer on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.timesheetTimer).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
