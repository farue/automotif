import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import dayjs from 'dayjs/esm';

import { DATE_TIME_FORMAT } from 'app/config/input.constants';
import { ITimesheetProjectMember, TimesheetProjectMember } from '../timesheet-project-member.model';

import { TimesheetProjectMemberService } from './timesheet-project-member.service';

describe('TimesheetProjectMember Service', () => {
  let service: TimesheetProjectMemberService;
  let httpMock: HttpTestingController;
  let elemDefault: ITimesheetProjectMember;
  let expectedResult: ITimesheetProjectMember | ITimesheetProjectMember[] | boolean | null;
  let currentDate: dayjs.Dayjs;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    expectedResult = null;
    service = TestBed.inject(TimesheetProjectMemberService);
    httpMock = TestBed.inject(HttpTestingController);
    currentDate = dayjs();

    elemDefault = {
      id: 0,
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

    it('should create a TimesheetProjectMember', () => {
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

      service.create(new TimesheetProjectMember()).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TimesheetProjectMember', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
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

    it('should partial update a TimesheetProjectMember', () => {
      const patchObject = Object.assign(
        {
          start: currentDate.format(DATE_TIME_FORMAT),
        },
        new TimesheetProjectMember()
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

    it('should return a list of TimesheetProjectMember', () => {
      const returnedFromService = Object.assign(
        {
          id: 1,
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

    it('should delete a TimesheetProjectMember', () => {
      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult);
    });

    describe('addTimesheetProjectMemberToCollectionIfMissing', () => {
      it('should add a TimesheetProjectMember to an empty array', () => {
        const timesheetProjectMember: ITimesheetProjectMember = { id: 123 };
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing([], timesheetProjectMember);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetProjectMember);
      });

      it('should not add a TimesheetProjectMember to an array that contains it', () => {
        const timesheetProjectMember: ITimesheetProjectMember = { id: 123 };
        const timesheetProjectMemberCollection: ITimesheetProjectMember[] = [
          {
            ...timesheetProjectMember,
          },
          { id: 456 },
        ];
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing(timesheetProjectMemberCollection, timesheetProjectMember);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TimesheetProjectMember to an array that doesn't contain it", () => {
        const timesheetProjectMember: ITimesheetProjectMember = { id: 123 };
        const timesheetProjectMemberCollection: ITimesheetProjectMember[] = [{ id: 456 }];
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing(timesheetProjectMemberCollection, timesheetProjectMember);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetProjectMember);
      });

      it('should add only unique TimesheetProjectMember to an array', () => {
        const timesheetProjectMemberArray: ITimesheetProjectMember[] = [{ id: 123 }, { id: 456 }, { id: 14666 }];
        const timesheetProjectMemberCollection: ITimesheetProjectMember[] = [{ id: 123 }];
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing(
          timesheetProjectMemberCollection,
          ...timesheetProjectMemberArray
        );
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const timesheetProjectMember: ITimesheetProjectMember = { id: 123 };
        const timesheetProjectMember2: ITimesheetProjectMember = { id: 456 };
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing([], timesheetProjectMember, timesheetProjectMember2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(timesheetProjectMember);
        expect(expectedResult).toContain(timesheetProjectMember2);
      });

      it('should accept null and undefined values', () => {
        const timesheetProjectMember: ITimesheetProjectMember = { id: 123 };
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing([], null, timesheetProjectMember, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(timesheetProjectMember);
      });

      it('should return initial array if no TimesheetProjectMember is added', () => {
        const timesheetProjectMemberCollection: ITimesheetProjectMember[] = [{ id: 123 }];
        expectedResult = service.addTimesheetProjectMemberToCollectionIfMissing(timesheetProjectMemberCollection, undefined, null);
        expect(expectedResult).toEqual(timesheetProjectMemberCollection);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});
