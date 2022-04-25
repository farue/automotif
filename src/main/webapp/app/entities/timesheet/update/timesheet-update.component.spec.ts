import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject, from } from 'rxjs';

import { TimesheetService } from '../service/timesheet.service';
import { ITimesheet, Timesheet } from '../timesheet.model';
import { ITenant } from 'app/entities/tenant/tenant.model';
import { TenantService } from 'app/entities/tenant/service/tenant.service';

import { TimesheetUpdateComponent } from './timesheet-update.component';

describe('Timesheet Management Update Component', () => {
  let comp: TimesheetUpdateComponent;
  let fixture: ComponentFixture<TimesheetUpdateComponent>;
  let activatedRoute: ActivatedRoute;
  let timesheetService: TimesheetService;
  let tenantService: TenantService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      declarations: [TimesheetUpdateComponent],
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
      .overrideTemplate(TimesheetUpdateComponent, '')
      .compileComponents();

    fixture = TestBed.createComponent(TimesheetUpdateComponent);
    activatedRoute = TestBed.inject(ActivatedRoute);
    timesheetService = TestBed.inject(TimesheetService);
    tenantService = TestBed.inject(TenantService);

    comp = fixture.componentInstance;
  });

  describe('ngOnInit', () => {
    it('Should call member query and add missing value', () => {
      const timesheet: ITimesheet = { id: 456 };
      const member: ITenant = { id: 93863 };
      timesheet.member = member;

      const memberCollection: ITenant[] = [{ id: 77968 }];
      jest.spyOn(tenantService, 'query').mockReturnValue(of(new HttpResponse({ body: memberCollection })));
      const expectedCollection: ITenant[] = [member, ...memberCollection];
      jest.spyOn(tenantService, 'addTenantToCollectionIfMissing').mockReturnValue(expectedCollection);

      activatedRoute.data = of({ timesheet });
      comp.ngOnInit();

      expect(tenantService.query).toHaveBeenCalled();
      expect(tenantService.addTenantToCollectionIfMissing).toHaveBeenCalledWith(memberCollection, member);
      expect(comp.membersCollection).toEqual(expectedCollection);
    });

    it('Should update editForm', () => {
      const timesheet: ITimesheet = { id: 456 };
      const member: ITenant = { id: 89488 };
      timesheet.member = member;

      activatedRoute.data = of({ timesheet });
      comp.ngOnInit();

      expect(comp.editForm.value).toEqual(expect.objectContaining(timesheet));
      expect(comp.membersCollection).toContain(member);
    });
  });

  describe('save', () => {
    it('Should call update service on save for existing entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<Timesheet>>();
      const timesheet = { id: 123 };
      jest.spyOn(timesheetService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheet });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheet }));
      saveSubject.complete();

      // THEN
      expect(comp.previousState).toHaveBeenCalled();
      expect(timesheetService.update).toHaveBeenCalledWith(timesheet);
      expect(comp.isSaving).toEqual(false);
    });

    it('Should call create service on save for new entity', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<Timesheet>>();
      const timesheet = new Timesheet();
      jest.spyOn(timesheetService, 'create').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheet });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.next(new HttpResponse({ body: timesheet }));
      saveSubject.complete();

      // THEN
      expect(timesheetService.create).toHaveBeenCalledWith(timesheet);
      expect(comp.isSaving).toEqual(false);
      expect(comp.previousState).toHaveBeenCalled();
    });

    it('Should set isSaving to false on error', () => {
      // GIVEN
      const saveSubject = new Subject<HttpResponse<Timesheet>>();
      const timesheet = { id: 123 };
      jest.spyOn(timesheetService, 'update').mockReturnValue(saveSubject);
      jest.spyOn(comp, 'previousState');
      activatedRoute.data = of({ timesheet });
      comp.ngOnInit();

      // WHEN
      comp.save();
      expect(comp.isSaving).toEqual(true);
      saveSubject.error('This is an error!');

      // THEN
      expect(timesheetService.update).toHaveBeenCalledWith(timesheet);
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
  });
});
