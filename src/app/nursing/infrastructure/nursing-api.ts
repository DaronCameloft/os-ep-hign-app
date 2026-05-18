import { Injectable } from '@angular/core'
import { BaseApi } from '../../shared/infrastructure/base-api';
import { ExaminerApiEndpoint } from './examiners-api-endpoint';
import { PatientsApiEndpoint } from './patients-api-endpoint';
import { MentalStateExamsApiEndpoint } from './mental-state-exams-api-endpoint';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Examiner } from '../domain/model/examiners.entity';
import { Patient } from '../domain/model/patients.entity';
import { MentalStateExamEntity } from '../domain/model/mental-state-exam.entity';

@Injectable({providedIn: 'root'})

export class NursingApi extends BaseApi {
  private examinersApiEndpoint: ExaminerApiEndpoint
  private patientsApiEndpoint: PatientsApiEndpoint
  private mentalStateExamsApiEndpoint: MentalStateExamsApiEndpoint

  constructor(private http: HttpClient) {
    super();
    this.examinersApiEndpoint = new ExaminerApiEndpoint(this.http)
    this.patientsApiEndpoint = new PatientsApiEndpoint(this.http)
    this.mentalStateExamsApiEndpoint = new MentalStateExamsApiEndpoint(this.http)
  }

  getExaminers(): Observable<Examiner[]> {
    return this.examinersApiEndpoint.getAll()
  }

  getPatients(): Observable<Patient[]> {
    return this.patientsApiEndpoint.getAll()
  }

  getMentalStateExams(): Observable<MentalStateExamEntity[]> {
    return this.mentalStateExamsApiEndpoint.getAll()
  }
}
