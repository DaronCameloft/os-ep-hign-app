import { MentalStateExamResource, MentalStateExamsResponse } from './mental-state-exams.response';
import { MentalStateExamEntity } from '../domain/model/mental-state-exam.entity';
import { BaseAssembler } from '../../shared/infrastructure/base-assembler';

export class MentalStateExamAssembler implements BaseAssembler<
  MentalStateExamEntity,
  MentalStateExamResource,
  MentalStateExamsResponse
> {
  toEntitiesFromResponse(response: MentalStateExamsResponse): MentalStateExamEntity[] {
    return response.map((resource) => this.toEntityFromResource(resource));
  }

  toEntityFromResource(resource: MentalStateExamResource): MentalStateExamEntity {
    return new MentalStateExamEntity(
      resource.id,
      resource.patientId,
      resource.examinerId,
      resource.examDate,
      resource.orientationScore,
      resource.registrationScore,
      resource.attentionAndCalculationScore,
      resource.recallScore,
      resource.languageScore,
    );
  }

  toResourceFromEntity(entity: MentalStateExamEntity): MentalStateExamResource {
    return {
      id: entity.id,
      patientId: entity.patientId,
      examinerId: entity.examinerId,
      examDate: entity.examDate,
      orientationScore: entity.orientationScore,
      registrationScore: entity.registrationScore,
      attentionAndCalculationScore: entity.attentionAndCalculationScore,
      recallScore: entity.recallScore,
      languageScore: entity.languageScore,
    };
  }
}
