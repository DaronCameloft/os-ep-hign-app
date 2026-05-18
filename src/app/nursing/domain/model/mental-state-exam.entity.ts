import { Patient } from './patients.entity';
import { Examiner } from './examiners.entity';
import { BaseEntity } from '../../../shared/domain/model/base-entity';


/**
 * Represents a Mini Mental State Examination result.
 *
 * @author Victor Paredes Maza
 */

export class MentalStateExamEntity implements BaseEntity {
  patient: Patient | null = null;
  examiner: Examiner | null = null;

  constructor(
    public id: number = 0,
    public patientId: number = 0,
    public examinerId: number = 0,
    public examDate: string = '',
    public orientationScore: number = 0,
    public registrationScore: number = 0,
    public attentionAndCalculationScore: number = 0,
    public recallScore: number = 0,
    public languageScore: number = 0,
  ) {}

  get totalScore(): number {
    return (
      this.orientationScore +
      this.registrationScore +
      this.attentionAndCalculationScore +
      this.recallScore +
      this.languageScore
    );
  }
}
