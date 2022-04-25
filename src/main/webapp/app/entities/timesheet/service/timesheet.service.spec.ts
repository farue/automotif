import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ITimesheet, Timesheet } from '../timesheet.model';

import { TimesheetService } from './timesheet.service';

describe('Timesheet Service', () => {
  let service: TimesheetService;
  let httpMock: HttpTestingController;
  let elemDefault: ITimesheet;
  let expectedResult: ITimesheet | ITimesheet[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(TimesheetService);
    httpMock = TestBed.inject(HttpTestingController);

    elemDefault = {
      id: 0,
      enabled: false,
    };
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = Object.assign({}, elemDefault);

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(elemDefault);
    });

    it('should create a Timesheet', () => {
      const returnedFromService = Object.assign(
        {
          id: 0,
        },
        elemDefault
      );

      const expected = Object.assign({}, returnedFromService);

      service.create(new Timesheet()).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Timesheet', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          enabled: true,
        },
        elemDefault
      );

      const expected = Object.assign({}, returnedFromService);

      service.update(expected).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Timesheet', () => {
      const patchObject = Object.assign(
        {
          enabled: true,
        },
        new Timesheet()
      );

      const returnedFromService = Object.assign(patchObject, elemDefault);

      const expected = Object.assign({}, returnedFromService);

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Timesheet', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          enabled: true,
        },
        elemDefault
      );

      const expected = Object.assign({}, returnedFromService);

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toContainEqual(expected);
    });

    it('should delete a Timesheet', () => {
      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult);
    });

    describe('addTimesheetToCollectionIfMissing', () => {
      it('should add a Timesheet to an empty array', () => {
        const timesheet: ITimesheet = { id: 123 };
        expectedResult = service.addTimesheetToCollectionIfMissing([], timesheet);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheet);
      });

      it('should not add a Timesheet to an array that contains it', () => {
        const timesheet: ITimesheet = { id: 123 };
        const timesheetCollection: ITimesheet[] = [
          {
            ...timesheet,
          },
          { id: 456 },
        ];
        expectedResult = service.addTimesheetToCollectionIfMissing(timesheetCollection, timesheet);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Timesheet to an array that doesn't contain it", () => {
        const timesheet: ITimesheet = { id: 123 };
        const timesheetCollection: ITimesheet[] = [{ id: 456 }];
        expectedResult = service.addTimesheetToCollectionIfMissing(timesheetCollection, timesheet);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheet);
      });

      it('should add only unique Timesheet to an array', () => {
        const timesheetArray: ITimesheet[] = [{ id: 123 }, { id: 456 }, { id: 22547 }];
        const timesheetCollection: ITimesheet[] = [{ id: 123 }];
        expectedResult = service.addTimesheetToCollectionIfMissing(timesheetCollection, ...timesheetArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const timesheet: ITimesheet = { id: 123 };
        const timesheet2: ITimesheet = { id: 456 };
        expectedResult = service.addTimesheetToCollectionIfMissing([], timesheet, timesheet2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheet);
        expect(expectedResult).toContain(timesheet2);
      });

      it('should accept null and undefined values', () => {
        const timesheet: ITimesheet = { id: 123 };
        expectedResult = service.addTimesheetToCollectionIfMissing([], null, timesheet, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheet);
      });

      it('should return initial array if no Timesheet is added', () => {
        const timesheetCollection: ITimesheet[] = [{ id: 123 }];
        expectedResult = service.addTimesheetToCollectionIfMissing(timesheetCollection, undefined, null);
        expect(expectedResult).toEqual(timesheetCollection);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
