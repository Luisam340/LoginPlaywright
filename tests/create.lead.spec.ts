import { test, expect } from '@playwright/test';
import { LeadPage } from '../src/pages/LeadPage';

test.describe('Salesforce Lead Creation', () => {
  test('crear un nuevo lead', async ({ page }) => {
    // Navegar a la home de Salesforce
    await page.goto('https://login.salesforce.com/');

    // Esperar a que cargue la página (ya estamos autenticados por el storage state)
    await page.waitForURL(/.*lightning.force.com.*/, { timeout: 30000 });

    const leadPage = new LeadPage(page);

    // Navegar a la página de creación de Lead
    await leadPage.navigateToNewLead();

    // Datos del lead (puedes personalizar estos datos)
    const leadData = {
      firstName: 'Juan',
      lastName: 'Pérez',
      company: 'Empresa Test SA',
      email: 'juan.perez@empresatest.com',
      phone: '+34 600 123 456',
      title: 'Director de Ventas',
      leadStatus: 'Nuevo', // Puede variar según tu configuración: 'Nuevo', 'Trabajando', 'Cultivado', etc.
    };

    // Crear el lead
    await leadPage.createLead(leadData);

    // Verificar que el lead fue creado exitosamente
    const isCreated = await leadPage.verifyLeadCreated(leadData.lastName);
    expect(isCreated).toBeTruthy();

    console.log('✅ Lead creado exitosamente:', leadData.firstName, leadData.lastName);
  });

  test('crear lead con datos mínimos', async ({ page }) => {
    // Navegar a la home de Salesforce
    await page.goto('https://login.salesforce.com/');

    // Esperar a que cargue la página
    await page.waitForURL(/.*lightning.force.com.*/, { timeout: 30000 });

    const leadPage = new LeadPage(page);

    // Navegar a la página de creación de Lead
    await leadPage.navigateToNewLead();

    // Solo campos obligatorios
    const leadData = {
      lastName: 'García Test',
      company: 'Empresa Mínima SL',
    };

    // Crear el lead
    await leadPage.createLead(leadData);

    // Verificar que el lead fue creado exitosamente
    const isCreated = await leadPage.verifyLeadCreated(leadData.lastName);
    expect(isCreated).toBeTruthy();

    console.log('✅ Lead creado exitosamente con datos mínimos:', leadData.lastName);
  });
});
