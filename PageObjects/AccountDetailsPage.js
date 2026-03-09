// pages/AccountDetailsPage.js
const { expect } = require('@playwright/test');

exports.AccountDetailsPage = class AccountDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.continueLink = page.getByRole('link', { name: 'Continue' });
    this.noRadioButton = page.getByRole('radio', { name: 'No' });
  }

  async selectNoOption() {

    await this.page.waitForTimeout(1000);

    await this.noRadioButton.check();

    await this.page.waitForTimeout(2000);

    await expect(this.continueLink).toBeVisible();
    await this.continueLink.click();
  }
};
