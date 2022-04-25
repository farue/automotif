import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { ITimesheetProject, TimesheetProject } from '../timesheet-project.model';
import { TimesheetProjectService } from '../service/timesheet-project.service';

import { TimesheetProjectRoutingResolveService } from './timesheet-project-routing-resolve.service';

describe('TimesheetProject routing resolve service', () => {
  let mockRouter: Router;
  let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
  let routingResolveService: TimesheetProjectRoutingResolveService;
  let service: TimesheetProjectService;
  let resultTimesheetProject: ITimesheetProject | undefined;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, RouterTestingModule.withRoutes([])],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({}),
            },
          },
        },
      ],
    });
    mockRouter = TestBed.inject(Router);
    jest.spyOn(mockRouter, 'navigate').mockImplementation(() => Promise.resolve(true));
    mockActivatedRouteSnapshot = TestBed.inject(ActivatedRoute).snapshot;
    routingResolveService = TestBed.inject(TimesheetProjectRoutingResolveService);
    service = TestBed.inject(TimesheetProjectService);
    resultTimesheetProject = undefined;
  });

  describe('resolve', () => {
    it('should return ITimesheetProject returned by find', () => {
      // GIVEN
      service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
      mockActivatedRouteSnapshot.params = { id: 123 };

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetProject = result;
      });

      // THEN
      expect(service.find).toBeCalledWith(123);
      expect(resultTimesheetProject).toEqual({ id: 123 });
    });

    it('should return new ITimesheetProject if id is not provided', () => {
      // GIVEN
      service.find = jest.fn();
      mockActivatedRouteSnapshot.params = {};

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetProject = result;
      });

      // THEN
      expect(service.find).not.toBeCalled();
      expect(resultTimesheetProject).toEqual(new TimesheetProject());
    });

    it('should route to 404 page if data not found in server', () => {
      // GIVEN
      jest.spyOn(service, 'find').mockReturnValue(of(new HttpResponse({ body: null as unknown as TimesheetProject })));
      mockActivatedRouteSnapshot.params = { id: 123 };

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetProject = result;
      });

      // THEN
      expect(service.find).toBeCalledWith(123);
      expect(resultTimesheetProject).toEqual(undefined);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
    });
  });
});
