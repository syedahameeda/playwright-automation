// import { test, expect } from '@playwright/test';
// import { ApiClient } from '../../utils/apiClient';

// test.describe('User API tests (Spec-based)', () => {
//   let api: ApiClient;

//   test.beforeAll(async () => {
//     api = new ApiClient();
//     await api.init();
//   });

//   test('GET /api/users/{id}', async () => {
//     const response = await api.getUser(2);

//     expect(response.status()).toBe(200);

//     const body = await response.json();
//     expect(body.data.id).toBe(2);
//     expect(body.data.email).toContain('@');
//   });

//   test('POST /api/users', async () => {
//     const response = await api.createUser({
//       name: 'Hameeda',
//       job: 'QA Engineer'
//     });

//     expect(response.status()).toBe(201);

//     const body = await response.json();
//     expect(body.name).toBe('Hameeda');
//     expect(body.job).toBe('QA Engineer');
//     expect(body.id).toBeTruthy();
//   });
// });
