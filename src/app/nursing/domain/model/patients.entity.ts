/**
 * Represents a patient evaluated through a mental state exam.
 *
 * @author Victor Paredes Maza
 */
import { BaseEntity } from '../../../shared/domain/model/base-entity';


export class Patient implements BaseEntity {
  constructor(
    public id: number = 0,
    public firstName: string = '',
    public lastName: string = '',
    public photoUrl: string = '',
    public birthDate: string = '',
  ) {}

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}
