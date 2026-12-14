import { Given, When, Then, Before, After } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductPage } from '../pages/ProductPage';

let browser: Browser;
let page: Page;
let homePage: HomePage;
let searchResultsPage: SearchResultsPage;
let productPage: ProductPage;

Before({ timeout: 30000 }, async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  page = await context.newPage();
  homePage = new HomePage(page);
  searchResultsPage = new SearchResultsPage(page);
  productPage = new ProductPage(page);
});

After({ timeout: 30000 }, async () => {
  await browser.close();
});

Given('que el usuario navega a la página principal de Liverpool', { timeout: 60000 }, async () => {
  await homePage.navigate();
});

When('busca el término {string}', { timeout: 30000 }, async (term: string) => {
  await homePage.search(term);
});

Then('debería ver resultados de búsqueda que contengan {string}', { timeout: 30000 }, async (term: string) => {
  await searchResultsPage.verifyResultsContain(term);
});

When('aplica el filtro de marca {string}', { timeout: 30000 }, async (brand: string) => {
  await searchResultsPage.applyBrandFilter(brand);
});

Then('los resultados mostrados deberían ser de la marca {string}', { timeout: 30000 }, async (brand: string) => {
  await searchResultsPage.verifyAllResultsAreBrand(brand);
});

When('selecciona el primer producto de los resultados', { timeout: 30000 }, async () => {
  await searchResultsPage.clickFirstProduct();
});

When('hace clic en el botón {string}', { timeout: 30000 }, async (buttonText: string) => {
  if (buttonText.toLowerCase().includes('bolsa') || buttonText.toLowerCase().includes('carrito')) {
      await productPage.addToCart();
  }
});

Then('debería ver una confirmación de que el producto fue agregado', { timeout: 30000 }, async () => {
  await productPage.verifyAddedConfirmation();
});

When('hace clic en el enlace de {string}', { timeout: 30000 }, async (linkText: string) => {
  if (linkText.toLowerCase().includes('iniciar sesión')) {
      await homePage.goToLogin();
  }
});

When('ingresa el correo {string} y contraseña {string}', { timeout: 30000 }, async (email: string, pass: string) => {
  await page.locator('input[name="username"], input[type="email"]').first().fill(email);
  await page.locator('input[name="password"], input[type="password"]').first().fill(pass);
});

When('envía el formulario de login', { timeout: 30000 }, async () => {
  const submitBtn = page.locator('button[type="submit"]:has-text("Iniciar sesión"), button:has-text("Entrar"), button:has-text("Ingresar")').first();
  await submitBtn.click();
});

Then('debería ver un mensaje de error indicando credenciales incorrectas', { timeout: 30000 }, async () => {
  const errorMsg = page.locator('[role="alert"]')
    .or(page.getByText(/incorrect|inválid|error|verifica/i)).first();
  await expect(errorMsg).toBeVisible({ timeout: 15000 });
});