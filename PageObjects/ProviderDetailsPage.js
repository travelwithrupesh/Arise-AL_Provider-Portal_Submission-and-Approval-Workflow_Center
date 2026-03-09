// pages/ProviderDetailsPage.js
import {expect} from '@playwright/test';

export const ProviderDetailsPage = class ProviderDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators
    this.providerMenu = page.getByRole('button', { name: 'Provider', exact: true });
    this.ProfileMenu = page.getByRole('link', { name: 'Profile' });
    //this.providerDetailsLink = page.locator('span.k-treeview-leaf-text:has-text("Provider Details")');
    this.taxId = page.locator('#TaxID');
    this.legalEntityDropdown = page.locator('label:has-text("Legal Entity Type")').locator('..').locator('.k-dropdownlist');
    this.legalEntityList = page.locator('#LegalEntityTypeID-list');

    this.street1 = page.getByRole('textbox', { name: 'Street 1' });
    this.street2 = page.getByRole('textbox', { name: 'Street 2' });
    this.city = page.getByRole('textbox', { name: 'City' });
    this.zipCode = page.getByRole('textbox', { name: 'Zip Code' });
    this.stateDropdown = page.locator('#MainAddress_State_label')
    .locator('..')
    .locator('.k-dropdownlist');
    this.stateList = page.locator('#MainAddress_State-list');

    this.countyDropdown = page.locator('#MainAddress_fgCityStateZip').getByText('-- County --');
    this.countyList = page.locator('#MainAddress_CountyNameID-list');
    this.countySearchBox = page.getByRole('searchbox');

    this.primaryPhoneType = page.locator('#ProviderPhoneNumber_PhoneNumberTypeId_label');
    this.primaryPhoneNumber = page.getByRole('textbox', { name: 'Primary Phone Number' });
    this.alternatePhoneDropdown = page.locator('#ProviderPhoneNumber_panelAddress').getByText('-- Select --');
    this.alternatePhoneNumber = page.getByRole('textbox', { name: 'Alternate Phone Number' });

    this.continueButton = page.getByRole('button', { name: 'Continue' });
  }

  async fillProviderDetails() {
    await this.providerMenu.click();
    await this.ProfileMenu.click();
    await this.taxId.fill('123-12-8569');

    // Legal Entity
    await this.legalEntityDropdown.click();
    await this.legalEntityList.waitFor({ state: 'visible' });
    const corporationOption = this.legalEntityList.locator('.k-list-item', { hasText: 'Corporation' });
    await expect(corporationOption).toBeVisible();
    await expect(corporationOption).toBeEnabled();
    await corporationOption.scrollIntoViewIfNeeded();
    await corporationOption.click();

    // Address
    await this.street1.fill('Park Avenue, St Poll Road');
    await this.street2.fill('Near Cross Road');
    await this.city.fill('Adona');
    await this.page.waitForTimeout(1000);
    await expect(this.zipCode).toBeVisible();
    await this.zipCode.fill('72001-1234');

    await this.stateDropdown.click();
    await this.stateList.waitFor({ state: 'visible' });
    const alOption = this.stateList.locator('.k-list-item', { hasText: 'AL' });
    await expect(alOption).toBeVisible({ timeout: 10000 });
    await expect(alOption).toBeEnabled();
    await alOption.scrollIntoViewIfNeeded();
    await alOption.click();
    // County
    await this.countyDropdown.click();
    await this.page.waitForTimeout(1000);
    await this.countyList.waitFor({ state: 'visible' });
    await expect(this.countySearchBox).toBeVisible({ timeout: 10000 });
    await this.countySearchBox.fill('Perry');
    const countyOption = this.countyList.locator('.k-list-item', { hasText: 'Perry' });
    await expect(countyOption).toBeVisible({ timeout: 10000 });
    await countyOption.click();

    // Phones
    await this.primaryPhoneType.click();
    await this.page.waitForTimeout(1000);
    await expect(this.page.getByRole('option', { name: 'Cell Phone' })).toBeVisible();
    await this.page.getByRole('option', { name: 'Cell Phone' }).click();
    await this.page.waitForTimeout(1000);
    //await expect(this.primaryPhoneNumber).toBeVisible();
    await this.primaryPhoneNumber.type('(141) 125-6369', { delay: 100 });

    // await this.alternatePhoneDropdown.click();
    // await expect(this.page.getByRole('option', { name: 'Landline' })).toBeVisible();
    // await this.page.getByRole('option', { name: 'Landline' }).click();
    // await expect(this.alternatePhoneNumber).toBeVisible();
    // await this.alternatePhoneNumber.fill('(858) 636-9631');

    //Continue
    await expect(this.continueButton).toBeVisible();
    await this.continueButton.click();
  }
};


