// pages/AcknowledgementPage.js
const { expect } = require('@playwright/test');

exports.AcknowledgementPage = class AcknowledgementPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.SaveButton = page.getByRole('button', { name: 'Save' });
    this.checkboxes = [
      page.locator('#Questions_0__IsSelected_2'),
      page.locator('#Questions_1__IsSelected_2'),
      page.locator('#Questions_2__IsSelected_2'),
      page.locator('#Questions_3__IsSelected_2'),
      page.locator('#Questions_4__IsSelected_2'),
      page.locator('#Questions_5__IsSelected_2'),
    ];
  }

  async completeAcknowledgement() {
    // check all boxes
    for (const checkbox of this.checkboxes) {
      await checkbox.check();
    }

    // wait and click continue
    await expect(this.SaveButton).toBeVisible();
    await this.SaveButton.click();
  }
};
