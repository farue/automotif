import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITimesheetProject, TimesheetProject } from '../timesheet-project.model';

import { TimesheetProjectService } from './timesheet-project.service';

describe('TimesheetProject Service', () => {
  let service: TimesheetProjectService;
  let httpMock: HttpTestingController;
  let elemDefault: ITimesheetProject;
  let expectedResult: ITimesheetProject | ITimesheetProject[] | boolean | null;
  let currentDate: dayjs.Dayjs;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(TimesheetProjectService);
    httpMock = TestBed.inject(HttpTestingController);
    currentDate = dayjs();

    elemDefault = {
      id: 0,
      name: 'AAAAAAA',
      start: currentDate,
      end: currentDate,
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

    it('should create a TimesheetProject', () => {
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

      service.create(new TimesheetProject()).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TimesheetProject', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          name: 'BBBBBB',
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

      service.update(expected).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TimesheetProject', () => {
      const patchObject = Object.assign(
        {
          name: 'BBBBBB',
        },
        new TimesheetProject()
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

    it('should return a list of TimesheetProject', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
          name: 'BBBBBB',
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

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toContainEqual(expected);
    });

    it('should delete a TimesheetProject', () => {
      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult);
    });

    describe('addTimesheetProjectToCollectionIfMissing', () => {
      it('should add a TimesheetProject to an empty array', () => {
        const timesheetProject: ITimesheetProject = { id: 123 };
        expectedResult = service.addTimesheetProjectToCollectionIfMissing([], timesheetProject);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetProject);
      });

      it('should not add a TimesheetProject to an array that contains it', () => {
        const timesheetProject: ITimesheetProject = { id: 123 };
        const timesheetProjectCollection: ITimesheetProject[] = [
          {
            ...timesheetProject,
          },
          { id: 456 },
        ];
        expectedResult = service.addTimesheetProjectToCollectionIfMissing(timesheetProjectCollection, timesheetProject);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TimesheetProject to an array that doesn't contain it", () => {
        const timesheetProject: ITimesheetProject = { id: 123 };
        const timesheetProjectCollection: ITimesheetProject[] = [{ id: 456 }];
        expectedResult = service.addTimesheetProjectToCollectionIfMissing(timesheetProjectCollection, timesheetProject);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetProject);
      });

      it('should add only unique TimesheetProject to an array', () => {
        const timesheetProjectArray: ITimesheetProject[] = [{ id: 123 }, { id: 456 }, { id: 91114 }];
        const timesheetProjectCollection: ITimesheetProject[] = [{ id: 123 }];
        expectedResult = service.addTimesheetProjectToCollectionIfMissing(timesheetProjectCollection, ...timesheetProjectArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const timesheetProject: ITimesheetProject = { id: 123 };
        const timesheetProject2: ITimesheetProject = { id: 456 };
        expectedResult = service.addTimesheetProjectToCollectionIfMissing([], timesheetProject, timesheetProject2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetProject);
        expect(expectedResult).toContain(timesheetProject2);
      });

      it('should accept null and undefined values', () => {
        const timesheetProject: ITimesheetProject = { id: 123 };
        expectedResult = service.addTimesheetProjectToCollectionIfMissing([], null, timesheetProject, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetProject);
      });

      it('should return initial array if no TimesheetProject is added', () => {
        const timesheetProjectCollection: ITimesheetProject[] = [{ id: 123 }];
        expectedResult = service.addTimesheetProjectToCollectionIfMissing(timesheetProjectCollection, undefined, null);
        expect(expectedResult).toEqual(timesheetProjectCollection);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
