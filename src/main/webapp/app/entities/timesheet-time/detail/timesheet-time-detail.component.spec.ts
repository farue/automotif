import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { TimesheetTimeDetailComponent } from './timesheet-time-detail.component';

describe('TimesheetTime Management Detail Component', () => {
  let comp: TimesheetTimeDetailComponent;
  let fixture: ComponentFixture<TimesheetTimeDetailComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TimesheetTimeDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: { data: of({ timesheetTime: { id: 123 } }) },
        },
      ],
    })
      .overrideTemplate(TimesheetTimeDetailComponent, '')
      .compileComponents();
    fixture = TestBed.createComponent(TimesheetTimeDetailComponent);
    comp = fixture.componentInstance;
  });

  describe('OnInit', () => {
    it('Should load timesheetTime on init', () => {
      // WHEN
      comp.ngOnInit();

      // THEN
      expect(comp.timesheetTime).toEqual(expect.objectContaining({ id: 123 }));
    });
  });
});
