import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { TimesheetProjectMemberService } from '../service/timesheet-project-member.service';
import { ITimesheetProjectMember, TimesheetProjectMember } from '../timesheet-project-member.model';
import { ITimesheetProject } from 'app/entities/timesheet-project/timesheet-project.model';
import { TimesheetProjectService } from 'app/entities/timesheet-project/service/timesheet-project.service';
import { ITimesheet } from 'app/entities/timesheet/timesheet.model';
import { TimesheetService } from 'app/entities/timesheet/service/timesheet.service';

import { TimesheetProjectMemberUpdateComponent } from './timesheet-project-member-update.component';

describe('TimesheetProjectMember Management Update Component', () => {
  let comp: TimesheetProjectMemberUpdateComponent;
  let fixture: ComponentFixture<TimesheetProjectMemberUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let timesheetProjectMemberService: TimesheetProjectMemberService;
  let timesheetProjectService: TimesheetProjectService;
  let timesheetService: TimesheetService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [TimesheetProjectMemberUpdateComponent],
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
      .overrideTemplate(TimesheetProjectMemberUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetProjectMemberUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    timesheetProjectMemberService = TestBed.inject(TimesheetProjectMemberService);
    timesheetProjectService = TestBed.inject(TimesheetProjectService);
    timesheetService = TestBed.inject(TimesheetService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call TimesheetProject query and add missing value', () => {
      const timesheetProjectMember: ITimesheetProjectMember = { id: 456 };
      const project: ITimesheetProject = { id: 76697 };
      timesheetProjectMember.project = project;

      const timesheetProjectCollection: ITimesheetProject[] = [{ id: 83154 }];
      jest.spyOn(timesheetProjectService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetProjectCollection })));
      const additionalTimesheetProjects = [project];
      const expectedCollection: ITimesheetProject[] = [...additionalTimesheetProjects, ...timesheetProjectCollection];
      jest.spyOn(timesheetProjectService, 'addTimesheetProjectToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetProjectMember });
      comp.ngOnInit();

      expect(timesheetProjectService.query).toHaveBeenCalled();
      expect(timesheetProjectService.addTimesheetProjectToCollectionIfMissing).toHaveBeenCalledWith(
        timesheetProjectCollection,
        ...additionalTimesheetProjects
      );
      expect(comp.timesheetProjectsSharedCollection).toEqual(expectedCollection);
    });

    it('Should call Timesheet query and add missing value', () => {
      const timesheetProjectMember: ITimesheetProjectMember = { id: 456 };
      const timesheet: ITimesheet = { id: 42212 };
      timesheetProjectMember.timesheet = timesheet;

      const timesheetCollection: ITimesheet[] = [{ id: 82211 }];
      jest.spyOn(timesheetService, 'query').mockReturnValue(of(new HttpResponse({ body: timesheetCollection })));
      const additionalTimesheets = [timesheet];
      const expectedCollection: ITimesheet[] = [...additionalTimesheets, ...timesheetCollection];
      jest.spyOn(timesheetService, 'addTimesheetToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheetProjectMember });
      comp.ngOnInit();

      expect(timesheetService.query).toHaveBeenCalled();
      expect(timesheetService.addTimesheetToCollectionIfMissing).toHaveBeenCalledWith(timesheetCollection, ...additionalTimesheets);
      expect(comp.timesheetsSharedCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const timesheetProjectMember: ITimesheetProjectMember = { id: 456 };
      const project: ITimesheetProject = { id: 30108 };
      timesheetProjectMember.project = project;
      const timesheet: ITimesheet = { id: 11362 };
      timesheetProjectMember.timesheet = timesheet;

      activatedRoute.data = of({ timesheetProjectMember });
      comp.ngOnInit();

      expect(comp.editForm.value).toEqual(expect.objectContaining(timesheetProjectMember));
      expect(comp.timesheetProjectsSharedCollection).toContain(project);
      expect(comp.timesheetsSharedCollection).toContain(timesheet);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetProjectMember>>();
      const timesheetProjectMember = { id: 123 };
      jest.spyOn(timesheetProjectMemberService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetProjectMember });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetProjectMember }));
      saveSubject.complete();

      // THEN
      expect(comp.previousState).toHaveBeenCalled();
      expect(timesheetProjectMemberService.update).toHaveBeenCalledWith(timesheetProjectMember);
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetProjectMember>>();
      const timesheetProjectMember = new TimesheetProjectMember();
      jest.spyOn(timesheetProjectMemberService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetProjectMember });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheetProjectMember }));
      saveSubject.complete();

      // THEN
      expect(timesheetProjectMemberService.create).toHaveBeenCalledWith(timesheetProjectMember);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<TimesheetProjectMember>>();
      const timesheetProjectMember = { id: 123 };
      jest.spyOn(timesheetProjectMemberService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheetProjectMember });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(timesheetProjectMemberService.update).toHaveBeenCalledWith(timesheetProjectMember);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).not.toHaveBeenCalled();
    });
  });

  describe('Tracking relationships identifiers', () => {
    describe('trackTimesheetProjectById', () => {
      it('Should return tracked TimesheetProject primary key', () => {
        const entity = { id: 123 };
        const trackResult = comp.trackTimesheetProjectById(0, entity);
        expect(trackResult).toEqual(entity.id);
      });
    });

    describe('trackTimesheetById', () => {
      it('Should return tracked Timesheet primary key', () => {
        const entity = { id: 123 };
        const trackResult = comp.trackTimesheetById(0, entity);
        expect(trackResult).toEqual(entity.id);
      });
    });
  });
});
