import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  const username: string = process.env.USERNAME || "";
  const password: string = process.env.PASSWORD || "";
  const securityToken: string = process.env.SECURITY_TOKEN || "";

  // Ir a la página de login de Salesforce
  await page.goto('https://login.salesforce.com/');

  // Hacer login
  const loginPage = new LoginPage(page);
  // Si tienes security token, concatenarlo con la contraseña
  const passwordWithToken = securityToken ? password + securityToken : password;
  await loginPage.login(username, passwordWithToken);

  // Esperar a que la navegación complete y estemos en la home
  await page.waitForURL(/.*lightning.force.com.*/, { timeout: 30000 });

  // Verificar que el login fue exitoso
  await expect(page.getByRole("heading", { name: "Inicio de vendedor" })).toBeVisible({ timeout: 15000 });

  // Guardar el estado de autenticación
  await page.context().storageState({ path: authFile });

  console.log('✅ Sesión guardada exitosamente en:', authFile);
});
