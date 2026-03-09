import { test, expect } from '@playwright/test';
import { log } from 'console';
import { request } from 'http';
import { json } from 'stream/consumers';
//const {LoginPage} = require('../PageObjects/LoginPage.js');
const {POManager} =require ('../PageObjects/POManager')
const {ProviderDetailsPage} = require ('../PageObjects/ProviderDetailsPage')  
const {PointOfContactPage} = require ('../PageObjects/PointOfContactPage')
const {BackgroundCheckPage} = require ('../PageObjects/BackgroundCheckPage')  
const {AccountDetailsPage} = require ('../PageObjects/AccountDetailsPage')  
const {ProviderDocumentsPage} = require ('../PageObjects/ProviderDocumentsPage') 
const {AcknowledgementPage} = require ('../PageObjects/AcknowledgementPage')
const {ProviderSignaturePage} = require ('../PageObjects/ProviderSignaturePage')
const dataset = JSON.parse(JSON.stringify(require ("../TestData/LoginDetails.json")));


for (const data of dataset)
{
test (`Update Profile Information for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
await loginPage.goto();
await page.waitForLoadState('networkidle');
await loginPage.ValidLogin(data.username, data.password);
//await page.getByRole('link', {name:'Please complete your Provider'}).click();

const providerDetails = new ProviderDetailsPage(page);
await providerDetails.fillProviderDetails();

});

test (`Update Point of Contact Details for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.ValidLogin(data.username, data.password);
await page.getByRole('button', { name: 'Provider', exact: true }).click();
await page.getByRole('link', {name:'Profile'}).click();

const pocPage = new PointOfContactPage(page);
await pocPage.addPointOfContact({
      contactType: 'Executive Director',
      firstName: 'Sheena',
      lastName: 'Mathew',
      dob: '01/02/1990', // MM/DD/YYYY
    });

});

test(`Update Background check - ${data.username}`, async ({ page }) => {
      await page.getByRole('button', { name: 'Provider', exact: true }).click();
      await page.getByRole('link', { name: 'Profile' }).click();
      await page.waitForLoadState('networkidle');
      await page.getByRole('link', { name: 'Background Check' }).click(); 
      await page.locator('tbody tr').nth(0).locator('td:first-child a').click();
      await page.waitForLoadState('networkidle');
      
      await page.getByRole('link', { name: 'Add Criminal Background Check' }).click();
        await page.waitForTimeout(2000);

await page.locator('#Documents').setInputFiles('CBC_Doc.docx');
await page.waitForTimeout(2000);

const issuedDate = page.locator('#IssuedDate');
await expect(issuedDate).toBeVisible();
await issuedDate.click();
await issuedDate.fill('');
await issuedDate.fill('01/01/2026');
await expect(issuedDate).toHaveValue('01/01/2026');

const receivedDate = page.locator('#ReceivedDate');
await expect(receivedDate).toBeVisible();
await receivedDate.click();
await receivedDate.fill('');
await receivedDate.fill('01/02/2026');
await expect(receivedDate).toHaveValue('01/02/2026');

    

await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();

await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).click();

await page.locator('#Documents').setInputFiles('CBN_Doc.docx');
await page.waitForTimeout(2000);     

await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
await page.waitForLoadState('networkidle');
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();
await page.waitForTimeout(3000);
await page.getByRole('button', { name: 'Submit' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Submit' }).click();
await page.waitForTimeout(2000);

await page.getByRole('link', { name: 'Back to Background Check' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check' }).click();
await page.waitForTimeout(2000) //Submitted Background check applicaton for first user

//Upload Background check renewal document

await page.locator('tbody tr').nth(1).locator('td:first-child a').click();
      await page.waitForLoadState('networkidle');
      
      await page.getByRole('link', { name: 'Add Criminal Background Check' }).click();
    await page.waitForTimeout(2000);

      
    

await page.locator('#Documents').setInputFiles('CBC_Doc.docx');
await page.waitForTimeout(2000);

const issuedDate1 = page.locator('#IssuedDate');
await expect(issuedDate1).toBeVisible();
await issuedDate1.click();
await issuedDate1.fill('');
await issuedDate1.fill('01/01/2026');
await expect(issuedDate1).toHaveValue('01/01/2026');

const receivedDate1 = page.locator('#ReceivedDate');
await expect(receivedDate1).toBeVisible();
await receivedDate1.click();
await receivedDate1.fill('');
await receivedDate1.fill('01/02/2026');
await expect(receivedDate1).toHaveValue('01/02/2026');

await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();

await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).click();

await page.locator('#Documents').setInputFiles('CBN_Doc.docx');
await page.waitForTimeout(2000);     

await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
await page.waitForLoadState('networkidle');
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();
await page.waitForTimeout(2000);
await page.getByRole('button', { name: 'Submit' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Submit' }).click();
await page.waitForTimeout(2000);

await page.getByRole('link', { name: 'Back to Background Check' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check' }).click();
await page.waitForTimeout(1000) //Submitted Background check applicaton for first user
     
      });


test (`Update Account Details for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.ValidLogin(data.username, data.password);
await page.getByRole('button', { name: 'Provider', exact: true }).click();
await page.getByRole('link', {name:'Profile'}).click();
await page.locator('span.k-treeview-leaf-text:has-text("Account Details")').click();

const accountDetailsPage = new AccountDetailsPage(page);
await accountDetailsPage.selectNoOption();
});

test (`Update Provider Documents for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.ValidLogin(data.username, data.password);
await page.getByRole('button', { name: 'Provider', exact: true }).click();
await page.getByRole('link', {name:'Profile'}).click();
await page.locator('span.k-treeview-leaf-text:has-text("Provider Documents")').click();

const docsPage = new ProviderDocumentsPage(page);
await docsPage.uploadLicensingDocuments([
      '../TestData/LicensingApplicationAttachment1.docx',
      '../TestData/LicensingApplicationAttachment2.docx'
    ]);
});

test (`Update Acknowledgement Details for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.ValidLogin(data.username, data.password);
await page.getByRole('button', { name: 'Provider', exact: true }).click();
await page.getByRole('link', {name:'Profile'}).click();
await page.locator('span.k-treeview-leaf-text:has-text("Acknowledgement")').click();

const ackPage = new AcknowledgementPage(page);
await ackPage.completeAcknowledgement();

});

test (`Update Summary Page and Submit the application for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);
const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.ValidLogin(data.username, data.password);
await page.getByRole('button', { name: 'Provider', exact: true }).click();
await page.getByRole('link', {name:'Profile'}).click();
await page.locator('span.k-treeview-leaf-text:has-text("Summary")').click();

const sigPage = new ProviderSignaturePage(page);
await sigPage.signAndSubmit();
//await sigPage.pause();

});

};
