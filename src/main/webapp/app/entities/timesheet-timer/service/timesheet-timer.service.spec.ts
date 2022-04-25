import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITimesheetTimer, TimesheetTimer } from '../timesheet-timer.model';

import { TimesheetTimerService } from './timesheet-timer.service';

describe('TimesheetTimer Service', () => {
  let service: TimesheetTimerService;
  let httpMock: HttpTestingController;
  let elemDefault: ITimesheetTimer;
  let expectedResult: ITimesheetTimer | ITimesheetTimer[] | boolean | null;
  let currentDate: dayjs.Dayjs;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(TimesheetTimerService);
    httpMock = TestBed.inject(HttpTestingController);
    currentDate = dayjs();

    elemDefault = {
      id: 0,
      start: currentDate,
      pauseStart: currentDate,
      pause: 0,
    };
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = Object.assign(
        {
          start: currentDate.format(DATE_TIME_FORMAT),
          pauseStart: currentDate.format(DATE_TIME_FORMAT),
        },
        elemDefault
      );

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(elemDefault);
    });

    it('should create a TimesheetTimer', () => {
      const returnedFromService = Object.assign(
        {
          id: 0,
          start: currentDate.format(DATE_TIME_FORMAT),
          pauseStart: currentDate.format(DATE_TIME_FORMAT),
        },
        elemDefault
      );

      const expected = Object.assign(
        {
          start: currentDate,
          pauseStart: currentDate,
        },
        returnedFromService
      );

      service.create(new TimesheetTimer()).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TimesheetTimer', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          start: currentDate.format(DATE_TIME_FORMAT),
          pauseStart: currentDate.format(DATE_TIME_FORMAT),
          pause: 1,
        },
        elemDefault
      );

      const expected = Object.assign(
        {
          start: currentDate,
          pauseStart: currentDate,
        },
        returnedFromService
      );

      service.update(expected).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TimesheetTimer', () => {
      const patchObject = Object.assign(
        {
          pause: 1,
        },
        new TimesheetTimer()
      );

      const returnedFromService = Object.assign(patchObject, elemDefault);

      const expected = Object.assign(
        {
          start: currentDate,
          pauseStart: currentDate,
        },
        returnedFromService
      );

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of TimesheetTimer', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          start: currentDate.format(DATE_TIME_FORMAT),
          pauseStart: currentDate.format(DATE_TIME_FORMAT),
          pause: 1,
        },
        elemDefault
      );

      const expected = Object.assign(
        {
          start: currentDate,
          pauseStart: currentDate,
        },
        returnedFromService
      );

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toContainEqual(expected);
    });

    it('should delete a TimesheetTimer', () => {
      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult);
    });

    describe('addTimesheetTimerToCollectionIfMissing', () => {
      it('should add a TimesheetTimer to an empty array', () => {
        const timesheetTimer: ITimesheetTimer = { id: 123 };
        expectedResult = service.addTimesheetTimerToCollectionIfMissing([], timesheetTimer);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetTimer);
      });

      it('should not add a TimesheetTimer to an array that contains it', () => {
        const timesheetTimer: ITimesheetTimer = { id: 123 };
        const timesheetTimerCollection: ITimesheetTimer[] = [
          {
            ...timesheetTimer,
          },
          { id: 456 },
        ];
        expectedResult = service.addTimesheetTimerToCollectionIfMissing(timesheetTimerCollection, timesheetTimer);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TimesheetTimer to an array that doesn't contain it", () => {
        const timesheetTimer: ITimesheetTimer = { id: 123 };
        const timesheetTimerCollection: ITimesheetTimer[] = [{ id: 456 }];
        expectedResult = service.addTimesheetTimerToCollectionIfMissing(timesheetTimerCollection, timesheetTimer);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetTimer);
      });

      it('should add only unique TimesheetTimer to an array', () => {
        const timesheetTimerArray: ITimesheetTimer[] = [{ id: 123 }, { id: 456 }, { id: 20599 }];
        const timesheetTimerCollection: ITimesheetTimer[] = [{ id: 123 }];
        expectedResult = service.addTimesheetTimerToCollectionIfMissing(timesheetTimerCollection, ...timesheetTimerArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const timesheetTimer: ITimesheetTimer = { id: 123 };
        const timesheetTimer2: ITimesheetTimer = { id: 456 };
        expectedResult = service.addTimesheetTimerToCollectionIfMissing([], timesheetTimer, timesheetTimer2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetTimer);
        expect(expectedResult).toContain(timesheetTimer2);
      });

      it('should accept null and undefined values', () => {
        const timesheetTimer: ITimesheetTimer = { id: 123 };
        expectedResult = service.addTimesheetTimerToCollectionIfMissing([], null, timesheetTimer, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetTimer);
      });

      it('should return initial array if no TimesheetTimer is added', () => {
        const timesheetTimerCollection: ITimesheetTimer[] = [{ id: 123 }];
        expectedResult = service.addTimesheetTimerToCollectionIfMissing(timesheetTimerCollection, undefined, null);
        expect(expectedResult).toEqual(timesheetTimerCollection);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
