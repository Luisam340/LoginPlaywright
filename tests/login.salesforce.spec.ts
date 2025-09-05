import { test, expect } from '@playwright/test';
import { HomePage } from '../src/pages/HomePage';
import { LoginPage } from '../src/pages/LoginPage';

test('login', async ({ page }) => {
  const username: string = process.env.USERNAME || "";
  const password: string = process.env.PASSWORD || "";
  await page.goto('https://login.salesforce.com/');
  await expect(page).toHaveTitle(/Salesforce/);
  const loginPage = new LoginPage(page);
  await loginPage.login(username, password);
  const homePage = new HomePage(page);
  expect(await homePage.isHeadingVisible()).toBeTruthy();
});