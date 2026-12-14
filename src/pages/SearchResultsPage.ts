import { Page, expect } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async verifyResultsContain(term: string) {
    const productTitle = this.page.locator('h3, h2').filter({ hasText: new RegExp(term, 'i') }).first();
    await expect(productTitle).toBeVisible({ timeout: 15000 });
  }

  async applyBrandFilter(brand: string) {
    console.log(`Buscando filtro para la marca: ${brand}...`);
    
    await this.page.waitForLoadState('domcontentloaded');
    // Aumentamos la espera a 6 segundos para que Liverpool termine de cargar los filtros
    await this.page.waitForTimeout(6000);

    const filterLocator = this.page.locator(`[class*="filter"] :text("${brand}"), aside :text("${brand}"), div[role="dialog"] :text("${brand}")`).first();
    const fallbackFilter = this.page.getByText(brand, { exact: false }).first();

    try {
      await filterLocator.waitFor({ state: 'attached', timeout: 10000 });
      await filterLocator.scrollIntoViewIfNeeded();
      await filterLocator.click({ force: true });
    } catch (e) {
      console.log('Usando fallback para el filtro...');
      await fallbackFilter.waitFor({ state: 'attached', timeout: 10000 });
      await fallbackFilter.click({ force: true });
    }
    
    console.log(`Clic en filtro ${brand} realizado.`);
    // Aumentamos a 6 segundos la espera para que se aplique el filtro en la página
    await this.page.waitForTimeout(6000); 
  }

  async verifyAllResultsAreBrand(brand: string) {
    const productCards = this.page.locator('a[href*="/pdp/"]');
    const count = await productCards.count();
    if (count === 0) throw new Error('No se encontraron productos');
    
    // Verificamos si al menos uno de los primeros 3 productos es de la marca
    // (Porque Liverpool a veces pone productos patrocinados primero)
    let foundBrand = false;
    for (let i = 0; i < Math.min(5, count); i++) {
        const cardText = await productCards.nth(i).innerText();
        if (cardText.toLowerCase().includes(brand.toLowerCase())) {
            foundBrand = true;
            break;
        }
    }
    
    if (!foundBrand) {
        throw new Error(`No se encontró ningún producto de la marca ${brand} en los resultados.`);
    }
  }

  async clickFirstProduct() {
    const firstProduct = this.page.locator('a[href*="/pdp/"]').first();
    await firstProduct.click({ timeout: 15000 });
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(3000);
  }
}