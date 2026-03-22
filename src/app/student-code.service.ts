import { Injectable } from '@angular/core';
import { Observable, from, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StudentCodeService {
  constructor() {}

  example_searchObservations(client, loincCode): Observable<any> {
    const queryParams = new URLSearchParams();
    queryParams.set('patient', client.patient.id);
    queryParams.set('code', loincCode);
    queryParams.set('_sort', '-date');
    return from<any[]>(client.request('Observation?' + queryParams, { flat: true }));
  }

  exercise_0_testScopes(): string {
    return 'launch profile openid online_access patient/Patient.read patient/Observation.read patient/MedicationRequest.*';
  }

  exercise_1_searchMedicationRequests(client): Observable<any> {
    const patientId = client.patient.id;
    return from<any[]>(
      client.request(`MedicationRequest?patient=${encodeURIComponent(patientId)}`, { flat: true })
    );
  }

  exercise_2_updateMedicationRequest(client, resource: any, status: string): Observable<any> {
    const updated = { ...resource, status };
    return from<any>(client.update(updated));
  }

  exercise_3_createMedicationRequest(client, medicationName: string): Observable<any> {
    const patientRef = `Patient/${client.patient.id}`;
    const newResource = {
      resourceType: 'MedicationRequest',
      status: 'draft',
      intent: 'order',
      subject: { reference: patientRef },
      medicationCodeableConcept: { text: medicationName }
    };
    return from<any>(client.create(newResource));
  }
}