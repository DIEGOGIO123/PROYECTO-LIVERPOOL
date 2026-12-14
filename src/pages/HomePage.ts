import { Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate() {
    await this.page.goto('https://www.liverpool.com.mx', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await this.page.waitForTimeout(3000); 
    await this.closePopups();
  }

  async closePopups() {
    const closeButtons = [
      this.page.locator('button:has-text("Aceptar")'),
      this.page.locator('button:has-text("Cerrar")'),
      this.page.locator('button[aria-label="Close"]'),
      this.page.locator('.modal-close')
    ];
    
    for (const btn of closeButtons) {
      try {
        if (await btn.isVisible({ timeout: 1000 })) {
          await btn.click({ timeout: 1000 });
        }
      } catch (e) {}
    }
  }

  async search(term: string) {
    const input = this.page.locator('#searchInput, input[type="search"], input[placeholder*="Buscar"]').first();
    await input.waitFor({ state: 'visible', timeout: 15000 });
    await input.fill(term);
    await input.press('Enter');
    await this.page.waitForURL(/.*search|.*buscar.*/, { timeout: 15000 }).catch(() => {});
    await this.page.waitForTimeout(3000);
  }

  async goToLogin() {
    const loginBtn = this.page.locator('a:has-text("Iniciar sesión"), button:has-text("Iniciar sesión"), a[href*="login"]').first();
    await loginBtn.click({ timeout: 15000 });
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2000);
  }
}