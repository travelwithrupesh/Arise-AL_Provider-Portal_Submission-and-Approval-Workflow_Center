import { chromium } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import users from '../TestData/LoginDetails.json';

export default async function globalSetup() {
  for (const [index, user] of users.entries()) {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await loginPage.validLogin(user.username, user.password);

    // ✅ Wait for user profile text in the header (after login)
    //await page.waitForSelector('text=Portal,', { timeout: 15000 });

    // Save storage state for each user
    await page.context().storageState({ path: `storageState-user${index + 1}.json` });

    await browser.close();
  }
}
