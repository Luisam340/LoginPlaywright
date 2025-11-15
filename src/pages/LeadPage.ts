import { Locator, Page, expect } from "@playwright/test";

export class LeadPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navega a la página de creación de un nuevo Lead
   */
  async navigateToNewLead() {
    // Navegar a través del App Launcher
    await this.page.getByRole('button', { name: 'App Launcher', exact: false }).click();
    await this.page.getByPlaceholder('Buscar aplicaciones y elementos...').fill('Leads');
    await this.page.getByText('Leads', { exact: true }).first().click();

    // Esperar a que cargue la página de Leads
    await this.page.waitForURL(/.*lightning.force.com.*Lead.*/, { timeout: 10000 });

    // Hacer clic en el botón "Nuevo"
    await this.page.getByRole('button', { name: 'Nuevo' }).click();

    // Esperar a que aparezca el formulario
    await expect(this.page.getByText('Información del lead')).toBeVisible({ timeout: 10000 });
  }

  /**
   * Crea un nuevo lead con la información proporcionada
   */
  async createLead(leadData: {
    lastName: string;
    firstName?: string;
    company: string;
    email?: string;
    phone?: string;
    title?: string;
    leadStatus?: string;
  }) {
    // Llenar campos obligatorios
    await this.page.getByLabel('Apellidos').fill(leadData.lastName);

    if (leadData.firstName) {
      await this.page.getByLabel('Nombre').fill(leadData.firstName);
    }

    await this.page.getByLabel('Empresa').fill(leadData.company);

    // Llenar campos opcionales
    if (leadData.email) {
      await this.page.getByLabel('Correo electrónico', { exact: false }).fill(leadData.email);
    }

    if (leadData.phone) {
      await this.page.getByLabel('Teléfono', { exact: false }).fill(leadData.phone);
    }

    if (leadData.title) {
      await this.page.getByLabel('Cargo', { exact: false }).fill(leadData.title);
    }

    if (leadData.leadStatus) {
      // Hacer clic en el campo de estado
      await this.page.getByLabel('Estado del lead').click();
      // Seleccionar el estado
      await this.page.getByRole('option', { name: leadData.leadStatus }).click();
    }

    // Guardar el lead
    await this.page.getByRole('button', { name: 'Guardar' }).click();

    // Esperar a que se guarde y redirija
    await this.page.waitForURL(/.*lightning.force.com.*Lead.*view/, { timeout: 15000 });
  }

  /**
   * Verifica que el lead fue creado exitosamente
   */
  async verifyLeadCreated(lastName: string) {
    // Verificar que estamos en la página de detalle del lead
    await expect(this.page.getByText(lastName)).toBeVisible({ timeout: 10000 });

    // Verificar que aparece el mensaje de éxito (opcional)
    const successMessage = this.page.locator('.forceToastMessage');
    if (await successMessage.isVisible({ timeout: 5000 })) {
      await expect(successMessage).toContainText(/creado|guardado/i);
    }

    return true;
  }

  /**
   * Navega directamente a la URL de creación de Lead
   */
  async navigateToNewLeadDirect() {
    await this.page.goto('https://[yourinstance].lightning.force.com/lightning/o/Lead/new');
    await expect(this.page.getByText('Información del lead')).toBeVisible({ timeout: 10000 });
  }
}
