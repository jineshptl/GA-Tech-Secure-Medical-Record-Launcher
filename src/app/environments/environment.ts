export const environment = {
  // clientId: "87aa970b-d7f8-4a8d-bde3-1085db35207d",
  // You must enter your client ID here
  //clientId: "7baa5c78-b863-4dc6-a54c-b94590bca8b7",
  // clientId: "210df7b6-2852-4a15-9e40-b58939096628",
  clientId: "fake_client_id",   // <-- Replace with your real client ID if given one
  fhirScope: 'launch profile openid online_access patient/Patient.read patient/MedicationRequest.read patient/MedicationRequest.*', // ✅ added MedicationRequest scopes
  redirectUri: 'http://localhost:4200/'
};
