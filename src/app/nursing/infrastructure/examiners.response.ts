/**
 * API resource payload definition for examiners.
 *
 * @author Victor Paredes Maza
 */
import { BaseResource } from '../../shared/infrastructure/base-response';


export interface ExaminerResource extends BaseResource {
  id: number;
  firstName: string;
  lastName: string;
  nationalProviderIdentifier: string;
}

export type ExaminersResponse = ExaminerResource[];
