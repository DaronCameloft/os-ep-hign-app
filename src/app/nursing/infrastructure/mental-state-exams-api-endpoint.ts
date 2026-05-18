import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { MentalStateExamEntity } from '../domain/model/mental-state-exam.entity';
import { MentalStateExamResource, MentalStateExamsResponse } from './mental-state-exams.response';
import { MentalStateExamAssembler } from './mental-state-exam.assembler';
import { HttpClient } from '@angular/common/http';

const endpointUrl =
  `${environment.platformProviderApiBaseUrl}${environment.platformProviderMentalStateExamsEndpointPath}`

export class MentalStateExamsApiEndpoint
  extends BaseApiEndpoint<MentalStateExamEntity, MentalStateExamResource, MentalStateExamsResponse, MentalStateExamAssembler> {

  constructor(http: HttpClient) {
    super(http, endpointUrl, new MentalStateExamAssembler());
  }

}
