import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { TimesheetProjectService } from '../service/timesheet-project.service';
import { ITimesheetProject, TimesheetProject } from '../timesheet-project.model';
import { ITenant } from 'app/entities/tenant/tenant.model';
import { TenantService } from 'app/entities/tenant/service/tenant.service';
import { ITimesheetTask } from 'app/entities/timesheet-task/timesheet-task.model';
import { TimesheetTaskService } from 'app/entities/timesheet-task/service/timesheet-task.service';

import { TimesheetProjectUpdateComponent } from './timesheet-project-update.component';

describe('TimesheetProject Management Update Component', () => {
  let comp: TimesheetProjectUpdateComponent;
  let fixture: ComponentFixture<TimesheetProjectUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let timesheetProjectService: TimesheetProjectService;
  let tenantService: TenantService;
  let timesheetTaskService: TimesheetTaskService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [TimesheetProjectUpdateComponent],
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
      .overrideTemplate(TimesheetProjectUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetProjectUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    timesheetProjectService = TestBed.inject(TimesheetProjectService);
    tenantService = TestBed.inject(TenantService);
    timesheetTaskService = TestBed.inject(TimesheetTaskService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call Tenant query and add missing value', () => {
      const timesheetProject: ITimesheetProject = { id: 456 };
      const owner: ITenant = { id: 30485 };
      timesheetProject.owner = owner;

      const tenantCollection: ITenant[] = [{ id: 37596 }];
      jest.spyOn(tenantService, 'query').mockReturnValue(of(new HttpResponse({ body: tenantCollection })));
      const additionalTenants = [owner];
      const expectedCollection: ITenant[] = [...additionalTenants, ...tenantCollection];
      jest.spyOn(tenantService, 'addTenantToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetProject });
      comp.ngOnInit();

      expect(tenantService.query).toHaveBeenCalled();
      expect(tenantService.addTenantToCollectionIfMissing).toHaveBeenCalledWith(tenantCollection, ...additionalTenants);
      expect(comp.tenantsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call TimesheetTask query and add missing value', () => {
      const timesheetProject: ITimesheetProject = { id: 456 };
      const tasks: ITimesheetTask[] = [{ id: 6145 }];
      timesheetProject.tasks = tasks;

      const timesheetTaskCollection: ITimesheetTask[] = [{ id: 32135 }];
      jest.spyOn(timesheetTaskService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetTaskCollection })));
      const additionalTimesheetTasks = [...tasks];
      const expectedCollection: ITimesheetTask[] = [...additionalTimesheetTasks, ...timesheetTaskCollection];
      jest.spyOn(timesheetTaskService, 'addTimesheetTaskToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetProject });
      comp.ngOnInit();

      expect(timesheetTaskService.query).toHaveBeenCalled();
      expect(timesheetTaskService.addTimesheetTaskToCollectionIfMissing).toHaveBeenCalledWith(
        timesheetTaskCollection,
        ...additionalTimesheetTasks
      );
      expect(comp.timesheetTasksSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const timesheetProject: ITimesheetProject = { id: 456 };
      const owner: ITenant = { id: 19603 };
      timesheetProject.owner = owner;
      const tasks: ITimesheetTask = { id: 18064 };
      timesheetProject.tasks = [tasks];

      activatedRoute.data = of({ timesheetProject });
      comp.ngOnInit();

      expect(comp.editForm.value).toEqual(expect.objectContaining(timesheetProject));
      expect(comp.tenantsSharedCollection).toContain(owner);
      expect(comp.timesheetTasksSharedCollection).toContain(tasks);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetProject>>();
      const timesheetProject = { id: 123 };
      jest.spyOn(timesheetProjectService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetProject });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetProject }));
      saveSubject.complete();

      // THEN
      expect(comp.previousState).toHaveBeenCalled();
      expect(timesheetProjectService.update).toHaveBeenCalledWith(timesheetProject);
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetProject>>();
      const timesheetProject = new TimesheetProject();
      jest.spyOn(timesheetProjectService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetProject });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetProject }));
      saveSubject.complete();

      // THEN
      expect(timesheetProjectService.create).toHaveBeenCalledWith(timesheetProject);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetProject>>();
      const timesheetProject = { id: 123 };
      jest.spyOn(timesheetProjectService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetProject });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(timesheetProjectService.update).toHaveBeenCalledWith(timesheetProject);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Tracking relationships identifiers', () => {
    describe('trackTenantById', () => {
      it('Should return tracked Tenant primary key', () => {
        const entity = { id: 123 };
        const trackResult = comp.trackTenantById(0, entity);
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

  describe('Getting selected relationships', () => {
    describe('getSelectedTimesheetTask', () => {
      it('Should return option if no TimesheetTask is selected', () => {
        const option = { id: 123 };
        const result = comp.getSelectedTimesheetTask(option);
        expect(result === option).toEqual(true);
      });

      it('Should return selected TimesheetTask for according option', () => {
        const option = { id: 123 };
        const selected = { id: 123 };
        const selected2 = { id: 456 };
        const result = comp.getSelectedTimesheetTask(option, [selected2, selected]);
        expect(result === selected).toEqual(true);
        expect(result === selected2).toEqual(false);
        expect(result === option).toEqual(false);
      });

      it('Should return option if this TimesheetTask is not selected', () => {
        const option = { id: 123 };
        const selected = { id: 456 };
        const result = comp.getSelectedTimesheetTask(option, [selected]);
        expect(result === option).toEqual(true);
        expect(result === selected).toEqual(false);
      });
    });
  });
});
