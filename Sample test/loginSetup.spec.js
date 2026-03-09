import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObjects/LoginPage';
import users from '../TestData/LoginDetails.json';


// Define one test per user
for (const [index, user] of users.entries()) {
  test(`Login setup for user ${index + 1} (${user.username})`, async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.validLogin(user.username, user.password);

    // Save storage state separately for each user
    await page.context().storageState({ path: `storageState-user${index + 1}.json` });
  });
}
