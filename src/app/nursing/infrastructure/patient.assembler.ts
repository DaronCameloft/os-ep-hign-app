import { Patient } from '../domain/model/patients.entity';
import { PatientResource, PatientsResponse } from './patients.response';
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';

export class PatientAssembler implements BaseAssembler<Patient, PatientResource, PatientsResponse> {
  toEntitiesFromResponse(response: PatientsResponse): Patient[] {
    return response.map((resource) => this.toEntityFromResource(resource));
  }

  toEntityFromResource(resource: PatientResource): Patient {
    return new Patient(
      resource.id,
      resource.firstName,
      resource.lastName,
      resource.photoUrl,
      resource.birthDate,
    );
  }

  toResourceFromEntity(entity: Patient): PatientResource {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      photoUrl: entity.photoUrl,
      birthDate: entity.birthDate,
    };
  }
}
