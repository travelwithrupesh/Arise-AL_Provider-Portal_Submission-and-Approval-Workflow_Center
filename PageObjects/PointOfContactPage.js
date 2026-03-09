// pages/PointOfContactPage.js
const { expect } = require('@playwright/test');

exports.PointOfContactPage = class PointOfContactPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.addPOCDetails = page.locator('span.k-treeview-leaf-text:has-text("Point of Contact Details")');
    this.addPocButton = page.locator('a:has-text("Add POC Detail")');
    this.contactTypeDropdown = page.getByRole('combobox', { name: 'Contact Type' });
    this.contactTypeList = page.locator('#ContactTypeID_listbox');
    this.firstNameInput = page.locator('[name="Person.FirstName"]');
    this.lastNameInput = page.locator('[name="Person.LastName"]');
    this.dobInput = page.locator('#Person_DateOfBirth');
    this.saveButton = page.getByRole('button', { name: 'Save' });
  }

  async addPointOfContact({ contactType, firstName, lastName, dob }) {
    // Click Add POC
    await this.addPOCDetails.click();
    await this.addPocButton.click();


    // Select contact type
    await this.contactTypeDropdown.click();
    await this.contactTypeList.waitFor({ state: 'visible' });
    const option = this.contactTypeList.locator('.k-list-item', { hasText: contactType });
    await expect(option).toBeVisible();
    await option.click();

    // Fill names
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);

    // Fill DOB
    await expect(this.dobInput).toBeVisible();
    await this.dobInput.type(dob, { delay: 100 });
    await this.dobInput.press('Tab');

    // Save
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();

    
  }
};
