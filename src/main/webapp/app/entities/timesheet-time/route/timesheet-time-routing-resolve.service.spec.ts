import { TestBed } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRouteSnapshot, ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of } from 'rxjs';

import { ITimesheetTime, TimesheetTime } from '../timesheet-time.model';
import { TimesheetTimeService } from '../service/timesheet-time.service';

import { TimesheetTimeRoutingResolveService } from './timesheet-time-routing-resolve.service';

describe('TimesheetTime routing resolve service', () => {
  let mockRouter: Router;
  let mockActivatedRouteSnapshot: ActivatedRouteSnapshot;
  let routingResolveService: TimesheetTimeRoutingResolveService;
  let service: TimesheetTimeService;
  let resultTimesheetTime: ITimesheetTime | undefined;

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
    routingResolveService = TestBed.inject(TimesheetTimeRoutingResolveService);
    service = TestBed.inject(TimesheetTimeService);
    resultTimesheetTime = undefined;
  });

  describe('resolve', () => {
    it('should return ITimesheetTime returned by find', () => {
      // GIVEN
      service.find = jest.fn(id => of(new HttpResponse({ body: { id } })));
      mockActivatedRouteSnapshot.params = { id: 123 };

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetTime = result;
      });

      // THEN
      expect(service.find).toBeCalledWith(123);
      expect(resultTimesheetTime).toEqual({ id: 123 });
    });

    it('should return new ITimesheetTime if id is not provided', () => {
      // GIVEN
      service.find = jest.fn();
      mockActivatedRouteSnapshot.params = {};

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetTime = result;
      });

      // THEN
      expect(service.find).not.toBeCalled();
      expect(resultTimesheetTime).toEqual(new TimesheetTime());
    });

    it('should route to 404 page if data not found in server', () => {
      // GIVEN
      jest.spyOn(service, 'find').mockReturnValue(of(new HttpResponse({ body: null as unknown as TimesheetTime })));
      mockActivatedRouteSnapshot.params = { id: 123 };

      // WHEN
      routingResolveService.resolve(mockActivatedRouteSnapshot).subscribe(result => {
        resultTimesheetTime = result;
      });

      // THEN
      expect(service.find).toBeCalledWith(123);
      expect(resultTimesheetTime).toEqual(undefined);
      expect(mockRouter.navigate).toHaveBeenCalledWith(['404']);
    });
  });
});
