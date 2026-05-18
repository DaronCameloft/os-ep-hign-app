import { BaseResource } from '../../shared/infrastructure/base-response';

/**
 * API resource payload definition for patients.
 *
 * @author Victor Paredes Maza
 */
export interface PatientResource extends BaseResource {
  id: number;
  firstName: string;
  lastName: string;
  photoUrl: string;
  birthDate: string;
}

export type PatientsResponse = PatientResource[];
