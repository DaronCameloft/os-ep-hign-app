/**
 * Represents a healthcare examiner responsible for mental state exams.
 *
 * @author Victor Paredes Maza
 */
import { BaseEntity } from '../../../shared/domain/model/base-entity';


export class Examiner implements BaseEntity {
  constructor(
    public id: number = 0,
    public firstName: string = '',
    public lastName: string = '',
    public nationalProviderIdentifier: string = '',
  ) {}

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
