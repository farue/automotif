import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { ITimesheetTask, TimesheetTask } from '../timesheet-task.model';
import { TimesheetTaskService } from '../service/timesheet-task.service';

import { TimesheetTaskRoutingResolveService } from './timesheet-task-routing-resolve.service';

describe('TimesheetTask routing resolve service', () => {
  let mockRouter: Router;
  let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
  let routingResolveService: TimesheetTaskRoutingResolveService;
  let service: TimesheetTaskService;
  let resultTimesheetTask: ITimesheetTask | undefined;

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
    routingResolveService = TestBed.inject(TimesheetTaskRoutingResolveService);
    service = TestBed.inject(TimesheetTaskService);
    resultTimesheetTask = undefined;
  });

  describe('resolve', () => {
    it('should return ITimesheetTask returned by find', () => {
      // GIVEN
      service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
      mockActivatedRouteSnapshot.params = { id: 123 };

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetTask = result;
      });

      // THEN
      expect(service.find).toBeCalledWith(123);
      expect(resultTimesheetTask).toEqual({ id: 123 });
    });

    it('should return new ITimesheetTask if id is not provided', () => {
      // GIVEN
      service.find = jest.fn();
      mockActivatedRouteSnapshot.params = {};

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetTask = result;
      });

      // THEN
      expect(service.find).not.toBeCalled();
      expect(resultTimesheetTask).toEqual(new TimesheetTask());
    });

    it('should route to 404 page if data not found in server', () => {
      // GIVEN
      jest.spyOn(service, 'find').mockReturnValue(of(new HttpResponse({ body: null as unknown as TimesheetTask })));
      mockActivatedRouteSnapshot.params = { id: 123 };

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetTask = result;
      });

      // THEN
      expect(service.find).toBeCalledWith(123);
      expect(resultTimesheetTask).toEqual(undefined);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
    });
  });
});
