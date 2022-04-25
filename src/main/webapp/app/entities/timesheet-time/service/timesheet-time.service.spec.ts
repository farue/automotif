import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITimesheetTime, TimesheetTime } from '../timesheet-time.model';

import { TimesheetTimeService } from './timesheet-time.service';

describe('TimesheetTime Service', () => {
  let service: TimesheetTimeService;
  let httpMock: HttpTestingController;
  let elemDefault: ITimesheetTime;
  let expectedResult: ITimesheetTime | ITimesheetTime[] | boolean | null;
  let currentDate: dayjs.Dayjs;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(TimesheetTimeService);
    httpMock = TestBed.inject(HttpTestingController);
    currentDate = dayjs();

    elemDefault = {
      id: 0,
      start: currentDate,
      end: currentDate,
      effectiveTime: 0,
      pause: 0,
      description: 'AAAAAAA',
      editedFactor: 0,
      editedConstant: 0,
    };
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = Object.assign(
        {
          start: currentDate.format(DATE_TIME_FORMAT),
          end: currentDate.format(DATE_TIME_FORMAT),
        },
        elemDefault
      );

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(elemDefault);
    });

    it('should create a TimesheetTime', () => {
      const returnedFromService = Object.assign(
        {
          id: 0,
          start: currentDate.format(DATE_TIME_FORMAT),
          end: currentDate.format(DATE_TIME_FORMAT),
        },
        elemDefault
      );

      const expected = Object.assign(
        {
          start: currentDate,
          end: currentDate,
        },
        returnedFromService
      );

      service.create(new TimesheetTime()).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TimesheetTime', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          start: currentDate.format(DATE_TIME_FORMAT),
          end: currentDate.format(DATE_TIME_FORMAT),
          effectiveTime: 1,
          pause: 1,
          description: 'BBBBBB',
          editedFactor: 1,
          editedConstant: 1,
        },
        elemDefault
      );

      const expected = Object.assign(
        {
          start: currentDate,
          end: currentDate,
        },
        returnedFromService
      );

      service.update(expected).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TimesheetTime', () => {
      const patchObject = Object.assign(
        {
          start: currentDate.format(DATE_TIME_FORMAT),
          end: currentDate.format(DATE_TIME_FORMAT),
          effectiveTime: 1,
          pause: 1,
          description: 'BBBBBB',
          editedConstant: 1,
        },
        new TimesheetTime()
      );

      const returnedFromService = Object.assign(patchObject, elemDefault);

      const expected = Object.assign(
        {
          start: currentDate,
          end: currentDate,
        },
        returnedFromService
      );

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of TimesheetTime', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          start: currentDate.format(DATE_TIME_FORMAT),
          end: currentDate.format(DATE_TIME_FORMAT),
          effectiveTime: 1,
          pause: 1,
          description: 'BBBBBB',
          editedFactor: 1,
          editedConstant: 1,
        },
        elemDefault
      );

      const expected = Object.assign(
        {
          start: currentDate,
          end: currentDate,
        },
        returnedFromService
      );

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toContainEqual(expected);
    });

    it('should delete a TimesheetTime', () => {
      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult);
    });

    describe('addTimesheetTimeToCollectionIfMissing', () => {
      it('should add a TimesheetTime to an empty array', () => {
        const timesheetTime: ITimesheetTime = { id: 123 };
        expectedResult = service.addTimesheetTimeToCollectionIfMissing([], timesheetTime);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetTime);
      });

      it('should not add a TimesheetTime to an array that contains it', () => {
        const timesheetTime: ITimesheetTime = { id: 123 };
        const timesheetTimeCollection: ITimesheetTime[] = [
          {
            ...timesheetTime,
          },
          { id: 456 },
        ];
        expectedResult = service.addTimesheetTimeToCollectionIfMissing(timesheetTimeCollection, timesheetTime);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TimesheetTime to an array that doesn't contain it", () => {
        const timesheetTime: ITimesheetTime = { id: 123 };
        const timesheetTimeCollection: ITimesheetTime[] = [{ id: 456 }];
        expectedResult = service.addTimesheetTimeToCollectionIfMissing(timesheetTimeCollection, timesheetTime);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetTime);
      });

      it('should add only unique TimesheetTime to an array', () => {
        const timesheetTimeArray: ITimesheetTime[] = [{ id: 123 }, { id: 456 }, { id: 72732 }];
        const timesheetTimeCollection: ITimesheetTime[] = [{ id: 123 }];
        expectedResult = service.addTimesheetTimeToCollectionIfMissing(timesheetTimeCollection, ...timesheetTimeArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const timesheetTime: ITimesheetTime = { id: 123 };
        const timesheetTime2: ITimesheetTime = { id: 456 };
        expectedResult = service.addTimesheetTimeToCollectionIfMissing([], timesheetTime, timesheetTime2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetTime);
        expect(expectedResult).toContain(timesheetTime2);
      });

      it('should accept null and undefined values', () => {
        const timesheetTime: ITimesheetTime = { id: 123 };
        expectedResult = service.addTimesheetTimeToCollectionIfMissing([], null, timesheetTime, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetTime);
      });

      it('should return initial array if no TimesheetTime is added', () => {
        const timesheetTimeCollection: ITimesheetTime[] = [{ id: 123 }];
        expectedResult = service.addTimesheetTimeToCollectionIfMissing(timesheetTimeCollection, undefined, null);
        expect(expectedResult).toEqual(timesheetTimeCollection);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
