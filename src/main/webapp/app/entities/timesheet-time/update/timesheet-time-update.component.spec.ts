import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { TimesheetTimeService } from '../service/timesheet-time.service';
import { ITimesheetTime, TimesheetTime } from '../timesheet-time.model';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { TimesheetService } from 'app/entities/timesheet/service/timesheet.service';
import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';
import { TimesheetProjectService } from 'app/entities/timesheet-project/service/timesheet-project.service';
import { ITimesheetTask } from 'app/entities/timesheet-task/timesheet-task.model';
import { TimesheetTaskService } from 'app/entities/timesheet-task/service/timesheet-task.service';

import { TimesheetTimeUpdateComponent } from './timesheet-time-update.component';

describe('TimesheetTime Management Update Component', () => {
  let comp: TimesheetTimeUpdateComponent;
  let fixture: ComponentFixture<TimesheetTimeUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let timesheetTimeService: TimesheetTimeService;
  let timesheetService: TimesheetService;
  let timesheetProjectService: TimesheetProjectService;
  let timesheetTaskService: TimesheetTaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [TimesheetTimeUpdateComponent],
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
      .overrideTemplate(TimesheetTimeUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetTimeUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    timesheetTimeService = TestBed.inject(TimesheetTimeService);
    timesheetService = TestBed.inject(TimesheetService);
    timesheetProjectService = TestBed.inject(TimesheetProjectService);
    timesheetTaskService = TestBed.inject(TimesheetTaskService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Timesheet query and add missing value', () => {
      const timesheetTime: ITimesheetTime = { id: 456 };
      const timesheet: ITimesheet = { id: 6131 };
      timesheetTime.timesheet = timesheet;

      const timesheetCollection: ITimesheet[] = [{ id: 43575 }];
      jest.spyOn(timesheetService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetCollection })));
      const additionalTimesheets = [timesheet];
      const expectedCollection: ITimesheet[] = [...additionalTimesheets, ...timesheetCollection];
      jest.spyOn(timesheetService, 'addTimesheetToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      expect(timesheetService.query).toHaveBeenCalled();
      expect(timesheetService.addTimesheetToCollectionIfMissing).toHaveBeenCalledWith(timesheetCollection, ...additionalTimesheets);
      expect(comp.timesheetsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call TimesheetProject query and add missing value', () => {
      const timesheetTime: ITimesheetTime = { id: 456 };
      const project: ITimesheetProject = { id: 12888 };
      timesheetTime.project = project;

      const timesheetProjectCollection: ITimesheetProject[] = [{ id: 77207 }];
      jest.spyOn(timesheetProjectService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetProjectCollection })));
      const additionalTimesheetProjects = [project];
      const expectedCollection: ITimesheetProject[] = [...additionalTimesheetProjects, ...timesheetProjectCollection];
      jest.spyOn(timesheetProjectService, 'addTimesheetProjectToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      expect(timesheetProjectService.query).toHaveBeenCalled();
      expect(timesheetProjectService.addTimesheetProjectToCollectionIfMissing).toHaveBeenCalledWith(
        timesheetProjectCollection,
        ...additionalTimesheetProjects
      );
      expect(comp.timesheetProjectsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call TimesheetTask query and add missing value', () => {
      const timesheetTime: ITimesheetTime = { id: 456 };
      const task: ITimesheetTask = { id: 43779 };
      timesheetTime.task = task;

      const timesheetTaskCollection: ITimesheetTask[] = [{ id: 12255 }];
      jest.spyOn(timesheetTaskService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetTaskCollection })));
      const additionalTimesheetTasks = [task];
      const expectedCollection: ITimesheetTask[] = [...additionalTimesheetTasks, ...timesheetTaskCollection];
      jest.spyOn(timesheetTaskService, 'addTimesheetTaskToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      expect(timesheetTaskService.query).toHaveBeenCalled();
      expect(timesheetTaskService.addTimesheetTaskToCollectionIfMissing).toHaveBeenCalledWith(
        timesheetTaskCollection,
        ...additionalTimesheetTasks
      );
      expect(comp.timesheetTasksSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const timesheetTime: ITimesheetTime = { id: 456 };
      const timesheet: ITimesheet = { id: 22816 };
      timesheetTime.timesheet = timesheet;
      const project: ITimesheetProject = { id: 23400 };
      timesheetTime.project = project;
      const task: ITimesheetTask = { id: 61722 };
      timesheetTime.task = task;

      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      expect(comp.editForm.value).toEqual(expect.objectContaining(timesheetTime));
      expect(comp.timesheetsSharedCollection).toContain(timesheet);
      expect(comp.timesheetProjectsSharedCollection).toContain(project);
      expect(comp.timesheetTasksSharedCollection).toContain(task);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetTime>>();
      const timesheetTime = { id: 123 };
      jest.spyOn(timesheetTimeService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetTime }));
      saveSubject.complete();

      // THEN
      expect(comp.previousState).toHaveBeenCalled();
      expect(timesheetTimeService.update).toHaveBeenCalledWith(timesheetTime);
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetTime>>();
      const timesheetTime = new TimesheetTime();
      jest.spyOn(timesheetTimeService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetTime }));
      saveSubject.complete();

      // THEN
      expect(timesheetTimeService.create).toHaveBeenCalledWith(timesheetTime);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetTime>>();
      const timesheetTime = { id: 123 };
      jest.spyOn(timesheetTimeService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetTime });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(timesheetTimeService.update).toHaveBeenCalledWith(timesheetTime);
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

    describe('trackTimesheetProjectById', () => {
      it('Should return tracked TimesheetProject primary key', () => {
        const entity = { id: 123 };
        const trackResult = comp.trackTimesheetProjectById(0, entity);
        expect(trackResult).toEqual(entity.id);
      });
    });

    describe('trackTimesheetTaskById', () => {
      it('Should return tracked TimesheetTask primary key', () => {
        const entity = { id: 123 };
        const trackResult = comp.trackTimesheetTaskById(0, entity);
        expect(trackResult).toEqual(entity.id);
      });
    });
  });
});
