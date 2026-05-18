import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { Examiner } from '../domain/model/examiners.entity';
import { ExaminerResource, ExaminersResponse } from './examiners.response';
import { ExaminerAssembler } from './examiner.assembler';
import { HttpClient } from '@angular/common/http';

const endpointUrl =
  `${environment.platformProviderApiBaseUrl}${environment.platformProviderExaminersEndpointPath}`

export class ExaminerApiEndpoint
  extends BaseApiEndpoint<Examiner, ExaminerResource, ExaminersResponse, ExaminerAssembler> {

  constructor(http: HttpClient) {
    super(http, endpointUrl, new ExaminerAssembler());
  }
}
