import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { TimesheetTimerService } from '../service/timesheet-timer.service';
import { ITimesheetTimer, TimesheetTimer } from '../timesheet-timer.model';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { TimesheetService } from 'app/entities/timesheet/service/timesheet.service';

import { TimesheetTimerUpdateComponent } from './timesheet-timer-update.component';

describe('TimesheetTimer Management Update Component', () => {
  let comp: TimesheetTimerUpdateComponent;
  let fixture: ComponentFixture<TimesheetTimerUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let timesheetTimerService: TimesheetTimerService;
  let timesheetService: TimesheetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [TimesheetTimerUpdateComponent],
      providers: [
        FormBuilder,
        {
          provide: ActivatedRoute,
          useValue: {
            params: from([{}]),
          },
        },
      ],
    })
      .overrideTemplate(TimesheetTimerUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetTimerUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    timesheetTimerService = TestBed.inject(TimesheetTimerService);
    timesheetService = TestBed.inject(TimesheetService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call timesheet query and add missing value', () => {
      const timesheetTimer: ITimesheetTimer = { id: 456 };
      const timesheet: ITimesheet = { id: 91106 };
      timesheetTimer.timesheet = timesheet;

      const timesheetCollection: ITimesheet[] = [{ id: 79752 }];
      jest.spyOn(timesheetService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetCollection })));
      const expectedCollection: ITimesheet[] = [timesheet, ...timesheetCollection];
      jest.spyOn(timesheetService, 'addTimesheetToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetTimer });
      comp.ngOnInit();

      expect(timesheetService.query).toHaveBeenCalled();
      expect(timesheetService.addTimesheetToCollectionIfMissing).toHaveBeenCalledWith(timesheetCollection, timesheet);
      expect(comp.timesheetsCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const timesheetTimer: ITimesheetTimer = { id: 456 };
      const timesheet: ITimesheet = { id: 85811 };
      timesheetTimer.timesheet = timesheet;

      activatedRoute.data = of({ timesheetTimer });
      comp.ngOnInit();

      expect(comp.editForm.value).toEqual(expect.objectContaining(timesheetTimer));
      expect(comp.timesheetsCollection).toContain(timesheet);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetTimer>>();
      const timesheetTimer = { id: 123 };
      jest.spyOn(timesheetTimerService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetTimer });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetTimer }));
      saveSubject.complete();

      // THEN
      expect(comp.previousState).toHaveBeenCalled();
      expect(timesheetTimerService.update).toHaveBeenCalledWith(timesheetTimer);
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetTimer>>();
      const timesheetTimer = new TimesheetTimer();
      jest.spyOn(timesheetTimerService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetTimer });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetTimer }));
      saveSubject.complete();

      // THEN
      expect(timesheetTimerService.create).toHaveBeenCalledWith(timesheetTimer);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetTimer>>();
      const timesheetTimer = { id: 123 };
      jest.spyOn(timesheetTimerService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetTimer });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(timesheetTimerService.update).toHaveBeenCalledWith(timesheetTimer);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Tracking relationships identifiers', () => {
    describe('trackTimesheetById', () => {
      it('Should return tracked Timesheet primary key', () => {
        const entity = { id: 123 };
        const trackResult = comp.trackTimesheetById(0, entity);
        expect(trackResult).toEqual(entity.id);
      });
    });
  });
});
