const { expect } = require('@playwright/test');

class ProviderSignaturePage {
  constructor(page) {
    this.page = page;
    this.signatureCheckbox = page.locator('#Signature_Certify');
    this.signatureInput = page.getByLabel("Provider's Signature");
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
  }

  async signAndSubmit(signatureText = 'PP') {
    // Check the signature box
    await this.page.waitForTimeout(1000);
    await this.signatureCheckbox.check();

    // Fill in signature
    await this.signatureInput.fill(signatureText);
    await this.page.waitForTimeout(1000);


    // Ensure button is visible before clicking
    await expect(this.submitBtn).toBeVisible();
    await this.submitBtn.click();
  }
}

module.exports = { ProviderSignaturePage };
