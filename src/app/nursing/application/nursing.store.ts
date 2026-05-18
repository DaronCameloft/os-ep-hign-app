
import { Injectable, signal } from '@angular/core';
import { MentalStateExamEntity } from '../domain/model/mental-state-exam.entity';
import { NursingApi } from '../infrastructure/nursing-api';
import { forkJoin } from 'rxjs';
import { Patient } from '../domain/model/patients.entity';
import { Examiner } from '../domain/model/examiners.entity';


@Injectable({ providedIn: 'root' })
export class NursingStore {
  private readonly mentalStateExamsSignal = signal<MentalStateExamEntity[]>([]);
  private readonly loadingSignal = signal<boolean>(false);
  private readonly errorSignal = signal<string | null>(null);

  readonly mentalStateExams = this.mentalStateExamsSignal.asReadonly();
  readonly loading = this.loadingSignal.asReadonly();
  readonly error = this.errorSignal.asReadonly();

  constructor(private nursingApi: NursingApi) {
    this.loadMentalStateExams();
  }

  loadMentalStateExams(): void {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    forkJoin({
      patients: this.nursingApi.getPatients(),
      examiners: this.nursingApi.getExaminers(),
      exams: this.nursingApi.getMentalStateExams(),
    }).subscribe({
      next: ({ patients, examiners, exams }) => {
        const enrichedExams = exams.map((exam) =>
          this.assignRelations(exam, patients, examiners));

        this.mentalStateExamsSignal.set(enrichedExams);
        this.loadingSignal.set(false);
      },

      error: () => {
        this.errorSignal.set('Unable to load MentalStateExams');
        this.loadingSignal.set(false);
      },
    });
  }

  private assignRelations(
    exam: MentalStateExamEntity,
    patients: Patient[],
    examiners: Examiner[],
  ): MentalStateExamEntity {
    exam.patient = patients.find((patient) => patient.id === exam.patientId) ?? null;
    exam.examiner = examiners.find((examiner) => examiner.id === exam.examinerId) ?? null;
    return exam;
  }
}
