import { test as base } from '@playwright/test';
import LoginPage from '../PageObjects/LoginPage';
import loginDetails from '../TestData/LoginDetails.json';

export const test = base.extend({
  loginData: [loginDetails, { option: true }],  // provides JSON array
  login: async ({ page, loginData }, use) => {
    for (const creds of loginData) {
      const loginPage = new LoginPage(page);
      await loginPage.goto();
      await loginPage.ValidLogin(creds.username, creds.password);

      // Provide logged in session to test
      await use({ page, creds });

      // Clear session after each account (important)
      await page.context().clearCookies();
      await page.context().clearPermissions();
    }
  }
});

export const expect = base.expect;
export default { test, expect };
