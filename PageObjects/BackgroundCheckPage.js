// pages/BackgroundCheckPage.js
const { expect } = require('@playwright/test');

exports.BackgroundCheckPage = class BackgroundCheckPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.BackgroundCheckLink = page.locator('span.k-treeview-leaf-text:has-text("Background Check")');
    this.grid = page.locator('#gridCurrentBackgroundCheckforProviderandPOC');
    this.addCriminalCheckLink = page.getByRole('link', { name: 'Add Criminal Background Check' });
    this.uploadCanAuthLink = page.getByRole('link', { name: 'Upload CA/N Authorization Document' });
    this.documentsInput = page.locator('#Documents');
    this.saveButton = page.getByRole('button', { name: 'Save' });
    this.submitButton = page.getByRole('button', { name: 'Submit' });
    this.backToCheckDetailsLink = page.getByRole('link', { name: 'Back to Background Check Details' });
    this.backToCheckLink = page.getByRole('link', { name: 'Back to Background Check' });
  }

  async openFirstBackgroundCheck() {
    await this.grid.locator('td[role="gridcell"] a').first().click();
  }

  async openSecondBackgroundCheck() {
    await expect(this.grid).toBeVisible();
    await this.grid.locator('tbody tr').nth(1).locator('td:first-child a').click();
  }

  async addCriminalBackgroundCheck({ date, filePath }) {
    await expect(this.addCriminalCheckLink).toBeVisible();
    await this.addCriminalCheckLink.click();

    // Open calendar (start date)
    await this.page.locator('#IssuedDate').type('01/01/2026', { delay: 100 });
    await this.page.waitForTimeout(500);
    await this.page.locator('#ReceivedDate').type('01/10/2026', { delay: 100 });
    await this.page.waitForTimeout(500);

    // Upload file
    await this.documentsInput.setInputFiles(filePath);
    await expect(this.page.locator('text=Uploaded Date')).toBeVisible();

    // Save
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();

    // Back
    await expect(this.backToCheckDetailsLink).toBeVisible();
    await this.backToCheckDetailsLink.click();
  }

  async uploadCanAuthorization(filePath) {
    await expect(this.uploadCanAuthLink).toBeVisible();
    await this.uploadCanAuthLink.click();

    await this.documentsInput.setInputFiles(filePath);
    await expect(this.page.locator('text=Uploaded Date')).toBeVisible();

    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();

    await expect(this.backToCheckDetailsLink).toBeVisible();
    await this.backToCheckDetailsLink.click();
  }

  async submitBackgroundCheck() {
    await expect(this.submitButton).toBeVisible();
    await this.submitButton.click();

    await expect(this.backToCheckLink).toBeVisible();
    await this.backToCheckLink.click();
  }

};
