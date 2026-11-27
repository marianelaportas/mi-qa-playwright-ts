import { test } from '../src/fixtures/baseTest';

test.describe('Login', () => {
  test('Permite iniciar sesión con credenciales válidas', async ({ authTasks, authAssertions }) => {
    await authTasks.goToLoginPage();
    await authTasks.loginWithCredentials('standard_user', 'secret_sauce');

    await authAssertions.expectSuccessfulLogin();
  });
});
