import { ExaminerResource, ExaminersResponse } from './examiners.response';
import { Examiner } from '../domain/model/examiners.entity';
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';

export class ExaminerAssembler implements BaseAssembler<Examiner, ExaminerResource, ExaminersResponse> {
  toEntitiesFromResponse(response: ExaminersResponse): Examiner[] {
    return response.map((resource) => this.toEntityFromResource(resource));
  }

  toEntityFromResource(resource: ExaminerResource): Examiner {
    return new Examiner(
      resource.id,
      resource.firstName,
      resource.lastName,
      resource.nationalProviderIdentifier,
    );
  }

  toResourceFromEntity(entity: Examiner): ExaminerResource {
    return {
      id: entity.id,
      firstName: entity.firstName,
      lastName: entity.lastName,
      nationalProviderIdentifier: entity.nationalProviderIdentifier,
    };
  }
}
