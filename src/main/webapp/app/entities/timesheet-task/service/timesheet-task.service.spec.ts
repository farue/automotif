import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { ITimesheetTask, TimesheetTask } from '../timesheet-task.model';

import { TimesheetTaskService } from './timesheet-task.service';

describe('TimesheetTask Service', () => {
  let service: TimesheetTaskService;
  let httpMock: HttpTestingController;
  let elemDefault: ITimesheetTask;
  let expectedResult: ITimesheetTask | ITimesheetTask[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(TimesheetTaskService);
    httpMock = TestBed.inject(HttpTestingController);

    elemDefault = {
      id: 0,
      name: 'AAAAAAA',
      enabled: false,
      constant: 0,
      constantEditable: false,
      factor: 0,
      factorEditable: false,
      defaultTimespan: 0,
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

    it('should create a TimesheetTask', () => {
      const returnedFromService = Object.assign(
        {
          id: 0,
        },
        elemDefault
      );

      const expected = Object.assign({}, returnedFromService);

      service.create(new TimesheetTask()).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TimesheetTask', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          name: 'BBBBBB',
          enabled: true,
          constant: 1,
          constantEditable: true,
          factor: 1,
          factorEditable: true,
          defaultTimespan: 1,
        },
        elemDefault
      );

      const expected = Object.assign({}, returnedFromService);

      service.update(expected).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TimesheetTask', () => {
      const patchObject = Object.assign(
        {
          enabled: true,
          constant: 1,
          defaultTimespan: 1,
        },
        new TimesheetTask()
      );

      const returnedFromService = Object.assign(patchObject, elemDefault);

      const expected = Object.assign({}, returnedFromService);

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of TimesheetTask', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          name: 'BBBBBB',
          enabled: true,
          constant: 1,
          constantEditable: true,
          factor: 1,
          factorEditable: true,
          defaultTimespan: 1,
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

    it('should delete a TimesheetTask', () => {
      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult);
    });

    describe('addTimesheetTaskToCollectionIfMissing', () => {
      it('should add a TimesheetTask to an empty array', () => {
        const timesheetTask: ITimesheetTask = { id: 123 };
        expectedResult = service.addTimesheetTaskToCollectionIfMissing([], timesheetTask);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetTask);
      });

      it('should not add a TimesheetTask to an array that contains it', () => {
        const timesheetTask: ITimesheetTask = { id: 123 };
        const timesheetTaskCollection: ITimesheetTask[] = [
          {
            ...timesheetTask,
          },
          { id: 456 },
        ];
        expectedResult = service.addTimesheetTaskToCollectionIfMissing(timesheetTaskCollection, timesheetTask);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TimesheetTask to an array that doesn't contain it", () => {
        const timesheetTask: ITimesheetTask = { id: 123 };
        const timesheetTaskCollection: ITimesheetTask[] = [{ id: 456 }];
        expectedResult = service.addTimesheetTaskToCollectionIfMissing(timesheetTaskCollection, timesheetTask);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetTask);
      });

      it('should add only unique TimesheetTask to an array', () => {
        const timesheetTaskArray: ITimesheetTask[] = [{ id: 123 }, { id: 456 }, { id: 77644 }];
        const timesheetTaskCollection: ITimesheetTask[] = [{ id: 123 }];
        expectedResult = service.addTimesheetTaskToCollectionIfMissing(timesheetTaskCollection, ...timesheetTaskArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const timesheetTask: ITimesheetTask = { id: 123 };
        const timesheetTask2: ITimesheetTask = { id: 456 };
        expectedResult = service.addTimesheetTaskToCollectionIfMissing([], timesheetTask, timesheetTask2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetTask);
        expect(expectedResult).toContain(timesheetTask2);
      });

      it('should accept null and undefined values', () => {
        const timesheetTask: ITimesheetTask = { id: 123 };
        expectedResult = service.addTimesheetTaskToCollectionIfMissing([], null, timesheetTask, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetTask);
      });

      it('should return initial array if no TimesheetTask is added', () => {
        const timesheetTaskCollection: ITimesheetTask[] = [{ id: 123 }];
        expectedResult = service.addTimesheetTaskToCollectionIfMissing(timesheetTaskCollection, undefined, null);
        expect(expectedResult).toEqual(timesheetTaskCollection);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
