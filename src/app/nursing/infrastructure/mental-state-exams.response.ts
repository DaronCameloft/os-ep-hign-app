import { BaseResource } from '../../shared/infrastructure/base-response';

/**
 * API resource payload definition for mental state exams.
 *
 * @author Victor Paredes Maza
 */
export interface MentalStateExamResource extends BaseResource {
  id: number;
  patientId: number;
  examinerId: number;
  examDate: string;
  orientationScore: number;
  registrationScore: number;
  attentionAndCalculationScore: number;
  recallScore: number;
  languageScore: number;
}

export type MentalStateExamsResponse = MentalStateExamResource[];
