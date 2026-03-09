// pages/ProviderDocumentsPage.js
const { expect } = require('@playwright/test');

exports.ProviderDocumentsPage = class ProviderDocumentsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.providerDocsLink = page.getByRole('link', { name: 'Provider Documents' });
    this.pendingButtons = page.locator('button:has-text("[Pending]")');
    this.fileInputs = page.locator('input[type="file"]');
    this.uploadButton = page.getByRole('button', { name: 'Upload' });
    //this.continueLink = page.getByRole('link', { name: 'Continue' });
  }

  async uploadLicensingDocuments(filePath) {
    // Navigate to Provider Documents
    // await expect(this.providerDocsLink).toBeVisible();
    // await this.providerDocsLink.click();

    // First upload
    await this.pendingButtons.nth(0).click();
    await this.fileInputs.first().setInputFiles(filePath);

    await expect(this.uploadButton).toBeVisible();
    await this.uploadButton.click();

    await this.page.waitForTimeout(1000);

    // Second upload
    await this.pendingButtons.nth(0).click();
    await this.page.waitForTimeout(1000);
    await this.fileInputs.nth(1).setInputFiles(filePath);

    await expect(this.uploadButton).toBeVisible();
    await this.uploadButton.click();

    await this.page.waitForTimeout(1000);

    // Continue
    await expect(this.continueLink).toBeVisible();
    await this.continueLink.click();
  }
};
