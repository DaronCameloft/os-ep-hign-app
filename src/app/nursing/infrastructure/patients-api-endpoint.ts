import { environment } from '../../../environments/environment';
import { BaseApiEndpoint } from '../../shared/infrastructure/base-api-endpoint';
import { Patient } from '../domain/model/patients.entity';
import { PatientResource, PatientsResponse } from './patients.response';
import { PatientAssembler } from './patient.assembler';
import { HttpClient } from '@angular/common/http';

const endpointUrl =
  `${environment.platformProviderApiBaseUrl}${environment.platformProviderPatientsEndpointPath}`;

export class PatientsApiEndpoint
  extends BaseApiEndpoint<Patient, PatientResource, PatientsResponse, PatientAssembler> {

  constructor(http: HttpClient) {
    super(http, endpointUrl, new PatientAssembler());
  }

}
