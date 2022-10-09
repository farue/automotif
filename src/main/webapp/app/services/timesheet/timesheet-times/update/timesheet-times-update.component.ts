import { Component, OnInit } from '@angular/core';
import dayjs from 'dayjs/esm';
import { MediaService } from '../../../../shared/service/media.service';
import { filter } from 'rxjs';
import { AbstractControl, FormBuilder, Validators } from '@angular/forms';
import { distinctUntilChanged, finalize, map, switchMap, tap } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';
import { CreateTimesheetTimeDTO, ITimesheet, ITimesheetProject, ITimesheetTask, ITimesheetTime } from '../../timesheet.model';
import { isEqual } from 'lodash-es';
import { TimesheetService } from '../../timesheet.service';
import { isPresent } from '../../../../core/util/operators';

enum FormProperties {
  PROJECT = 'project',
  TASK = 'task',
  START = 'start',
  END = 'end',
  PAUSE = 'pause',
  FACTOR = 'factor',
  CONSTANT = 'constant',
  DESCRIPTION = 'description',
}

enum TimespanFormProperties {
  HOURS = 'hours',
  MINUTES = 'minutes',
}

@Component({
  selector: 'jhi-update',
  templateUrl: './timesheet-times-update.component.html',
  styleUrls: ['./timesheet-times-update.component.scss'],
})
export class TimesheetTimesUpdateComponent implements OnInit {
  private readonly defaultConstant = 0;
  private readonly defaultFactor = 1;
  private readonly maxAllowedTime = 24 * 60 * 60; // 1 day

  preset: ITimesheetTime | null = null;
  stopTimer = false;

  mobileMode$ = this.mediaService.isXs$;
  error = false;
  errorTimeInvalid = false;
  errorTooOld = false;
  loading = false;
  noProjects = false;

  FormProperties = FormProperties;
  TimespanFormProperties = TimespanFormProperties;

  formGroup = this.fb.group({
    [FormProperties.PROJECT]: [null, Validators.required],
    [FormProperties.TASK]: [null, Validators.required],
    [FormProperties.START]: [null, Validators.required],
    [FormProperties.END]: [null, Validators.required],
    [FormProperties.PAUSE]: this.fb.group({
      [TimespanFormProperties.HOURS]: [0, Validators.required],
      [TimespanFormProperties.MINUTES]: [0, Validators.required],
    }),

    [FormProperties.FACTOR]: [this.defaultFactor, Validators.required],
    [FormProperties.CONSTANT]: this.fb.group({
      [TimespanFormProperties.HOURS]: [0, Validators.required],
      [TimespanFormProperties.MINUTES]: [0, Validators.required],
    }),
    [FormProperties.DESCRIPTION]: ['', Validators.required],
  });

  timesheet?: ITimesheet;
  projects: ITimesheetProject[] = [];
  tasks: ITimesheetTask[] = [];
  descriptions: string[] = [];

  constructor(
    private timesheetService: TimesheetService,
    private fb: FormBuilder,
    private mediaService: MediaService,
    private activatedRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.setDefaults();
    this.initializePreset();
    this.initializeTimesFromPreset();
    this.activatedRoute.data.subscribe(({ time }) => {
      if (time) {
        this.preset = time;
        this.initializeTimesFromPreset();
      }
    });

    this.formGroup
      .get(FormProperties.PROJECT)!
      .valueChanges.pipe(
        filter(isPresent),
        switchMap(project => this.timesheetService.getTimesheetProjectTasks(this.timesheet!, project)),
        tap(tasks => {
          this.tasks = tasks;
          if (tasks.length > 0) {
            this.formGroup.get(FormProperties.TASK)!.setValue(tasks[0]);
          }
        })
      )
      .subscribe();
    this.formGroup
      .get(FormProperties.PROJECT)!
      .valueChanges.pipe(
        filter(isPresent),
        switchMap(project => this.timesheetService.getDescriptions(this.timesheet!, project)),
        tap(descriptions => {
          this.descriptions = descriptions;
        })
      )
      .subscribe();

    this.formGroup
      .get(FormProperties.TASK)!
      .valueChanges.pipe(tap((task: ITimesheetTask | null) => this.updatePropertiesBasedOnTask(task)))
      .subscribe();

    this.activatedRoute.data
      .pipe(
        distinctUntilChanged(isEqual),
        map(({ timesheet }) => timesheet as ITimesheet | undefined),
        tap(timesheet => {
          this.timesheet = timesheet;
        }),
        filter(isPresent),
        switchMap(timesheet => this.timesheetService.getTimesheetProjects(timesheet)),
        tap(projects => {
          this.projects = projects;
        }),
        tap(projects => {
          if (projects.length === 0) {
            this.noProjects = true;
          }
          if (projects.length > 0) {
            this.formGroup.get(FormProperties.PROJECT)!.setValue(projects[0]);
          }
        })
      )
      .subscribe();
  }

  get datetimeInputPattern(): string {
    const localeData = dayjs.localeData();
    return `${localeData.longDateFormat('L')} ${localeData.longDateFormat('LT')}`;
  }

  get constantVisible(): boolean {
    return this.constantDuration !== this.defaultConstant;
  }

  get factorVisible(): boolean {
    const factorValue = this.formGroup.get(FormProperties.FACTOR)!.value;
    return factorValue !== this.defaultFactor && factorValue !== 0;
  }

  get pauseDuration(): number {
    const pauseControl = this.formGroup.get(FormProperties.PAUSE)!;
    return this.getTimespanDuration(pauseControl);
  }

  get constantDuration(): number {
    const constantControl = this.formGroup.get(FormProperties.CONSTANT)!;
    return this.getTimespanDuration(constantControl);
  }

  getTimespanDuration(control: AbstractControl): number {
    const hours = control.get(TimespanFormProperties.HOURS)!.value as number;
    const minutes = control.get(TimespanFormProperties.MINUTES)!.value as number;
    return (hours * 60 + minutes) * 60;
  }

  displayProject(project: ITimesheetProject | null): string {
    if (!project) {
      return '';
    }
    return project.name ?? `Project ${String(project.id!)}`;
  }

  displayTask(task: ITimesheetTask | null): string {
    if (!task) {
      return '';
    }
    return task.name ?? `Task ${String(task.id!)}`;
  }

  calculateEffectiveTime(): number {
    const time = this.mapToDTO();
    const task: ITimesheetTask | null = this.formGroup.get(FormProperties.TASK)!.value;
    if (task) {
      const factor = time.editedFactor != null ? time.editedFactor : task.factor!;
      const constant = time.editedConstant != null ? time.editedConstant : task.constant!;
      if (factor === 0) {
        return constant;
      }
      if (time.start != null && time.end != null) {
        const diff = time.end.diff(time.start, 's');
        const pause = time.pause;
        const workedTime = diff - pause;
        const effectiveTime = workedTime * factor + constant;
        return effectiveTime > 0 ? effectiveTime : 0;
      }
    }
    return 0;
  }

  onCancel(): void {
    this.previousState();
  }

  onSave(): void {
    this.error = false;
    this.errorTimeInvalid = false;
    this.errorTooOld = false;
    this.loading = true;
    if (this.timesheet) {
      const time = this.mapToDTO();
      const effectiveTime = this.calculateEffectiveTime();
      if (!this.isEffectiveTimeValid(effectiveTime)) {
        this.errorTimeInvalid = true;
        this.loading = false;
        return;
      }
      const request = this.preset?.id
        ? this.timesheetService.updateTimesheetTime(this.timesheet.id!, this.preset.id, time)
        : this.timesheetService.createTimesheetTime(this.timesheet.id!, time);
      request
        .pipe(
          finalize(() => {
            this.loading = false;
          })
        )
        .subscribe({
          next: () => {
            this.previousState();
          },
          error: error => {
            if (error.error.errorKey === 'timesheettimeentrytooold') {
              this.errorTooOld = true;
            } else {
              this.error = true;
            }
          },
        });
    }
  }

  previousState(): void {
    window.history.back();
  }

  private isEffectiveTimeValid(effectiveTime: number): boolean {
    return effectiveTime > 0 && effectiveTime <= this.maxAllowedTime;
  }

  private mapToDTO(): CreateTimesheetTimeDTO {
    const task: ITimesheetTask | null = this.formGroup.get(FormProperties.TASK)!.value;
    let editedFactor: number | null = null;
    if (task?.factorEditable) {
      const factorValue = this.formGroup.get(FormProperties.FACTOR)!.value as number;
      if (task.factor !== factorValue) {
        editedFactor = factorValue;
      }
    }
    let editedConstant: number | null = null;
    if (task?.constantEditable) {
      const constantValue = this.constantDuration;
      if (task.constant !== constantValue) {
        editedConstant = constantValue;
      }
    }
    const project: ITimesheetProject | null = this.formGroup.get(FormProperties.PROJECT)!.value;
    return {
      start: this.formGroup.get(FormProperties.START)!.value,
      end: this.formGroup.get(FormProperties.END)!.value,
      pause: this.pauseDuration,
      description: this.formGroup.get(FormProperties.DESCRIPTION)!.value,
      editedFactor,
      editedConstant,
      taskId: task ? task.id : undefined,
      projectId: project ? project.id : undefined,
      stopTimer: this.stopTimer,
    };
  }

  private updatePropertiesBasedOnTask(task: ITimesheetTask | null): void {
    if (task) {
      this.formGroup.get(FormProperties.FACTOR)!.setValue(task.factor ?? this.defaultFactor);
      if (task.factorEditable) {
        this.formGroup.get(FormProperties.FACTOR)!.enable();
      } else {
        this.formGroup.get(FormProperties.FACTOR)!.disable();
      }

      const constantDuration = dayjs.duration((task.constant ?? this.defaultConstant) * 1000);
      this.formGroup.get(FormProperties.CONSTANT)!.patchValue({ hours: constantDuration.hours(), minutes: constantDuration.minutes() });
      if (task.constantEditable) {
        this.formGroup.get(FormProperties.CONSTANT)!.enable();
      } else {
        this.formGroup.get(FormProperties.CONSTANT)!.disable();
      }

      if (task.factor === 0) {
        this.formGroup.get(FormProperties.END)!.setValue(null);
        this.formGroup.get(FormProperties.END)!.disable();
      } else {
        if (this.formGroup.get(FormProperties.END)!.disabled) {
          this.setEndValue();
          this.formGroup.get(FormProperties.END)!.enable();
        }
      }

      if (task.defaultTimespan != null) {
        this.setEndValue(task.defaultTimespan);
      }
    } else {
      this.setDefaults();
      this.setEndValue();
    }
  }

  private setDefaults(): void {
    this.formGroup.get(FormProperties.FACTOR)!.setValue(this.defaultFactor);
    this.formGroup.get(FormProperties.FACTOR)!.disable();
    const constantDuration = dayjs.duration(this.defaultConstant * 1000);
    this.formGroup.get(FormProperties.CONSTANT)!.patchValue({ hours: constantDuration.hours(), minutes: constantDuration.minutes() });
    this.formGroup.get(FormProperties.CONSTANT)!.disable();
    this.formGroup.get(FormProperties.END)!.enable();
  }

  private setEndValue(timespanInSeconds = 30 * 60): void {
    const startTime = this.formGroup.get(FormProperties.START)!.value as dayjs.Dayjs | null;
    if (startTime) {
      this.formGroup.get(FormProperties.END)!.setValue(startTime.add(timespanInSeconds, 's'));
    }
  }

  private initializePreset(): void {
    if (this.timesheetService.timePreset) {
      this.stopTimer = true;
      this.preset = this.timesheetService.timePreset;
      this.timesheetService.timePreset = null;
    } else {
      this.stopTimer = false;
      const now = dayjs();
      this.preset = {
        start: now.subtract(30, 'm'),
        end: now,
        pause: 0,
      };
    }
  }

  private initializeTimesFromPreset(): void {
    if (this.preset?.start) {
      this.formGroup.get(FormProperties.START)!.setValue(this.preset.start);
    }
    if (this.preset?.end) {
      this.formGroup.get(FormProperties.END)!.setValue(this.preset.end);
    }
    if (this.preset?.pause) {
      const pause = this.preset.pause;
      const pauseDuration = dayjs.duration(pause, 's');
      this.formGroup.get([FormProperties.PAUSE, TimespanFormProperties.HOURS])!.setValue(pauseDuration.hours());
      this.formGroup.get([FormProperties.PAUSE, TimespanFormProperties.MINUTES])!.setValue(pauseDuration.minutes());
    }
    if (this.preset?.project) {
      this.formGroup.get(FormProperties.PROJECT)!.setValue(this.preset.project);
    }
    if (this.preset?.task) {
      this.formGroup.get(FormProperties.TASK)!.setValue(this.preset.task);
    }
    if (this.preset?.editedFactor) {
      this.formGroup.get(FormProperties.FACTOR)!.setValue(this.preset.editedFactor);
    }
    if (this.preset?.editedConstant) {
      this.formGroup.get(FormProperties.CONSTANT)!.setValue(this.preset.editedConstant);
    }
    if (this.preset?.description) {
      this.formGroup.get(FormProperties.DESCRIPTION)!.setValue(this.preset.description);
    }
  }
}
