import { test, expect } from '@playwright/test';
import { log } from 'console';
import { request } from 'http';
import { json } from 'stream/consumers';
//const {LoginPage} = require('../PageObjects/LoginPage.js');
const {POManager} =require ('../PageObjects/POManager')
const dataset = JSON.parse(JSON.stringify(require ("../TestData/LoginDetails.json")));

test ('Login Test', async ({page}) => {
// const browser = await chromium.launch();
// const context = await browser.newContext();
// const page = await context.newPage();

    const poManager = new POManager(page);
    
    const loginPage = poManager.getLoginPage();
    await loginPage.goto();
    //Verify the title of the log in Page
    console.log(await page.title());
    await expect (page).toHaveTitle(/ARISE CARE/)
    await loginPage.Validlogin(dataset.username, dataset.password);
    // Verify the title of the logged in Home Page
    console.log(await page.title());
    await expect (page).toHaveTitle(/Arise - Dashboard/)

});
for (const data of dataset)
{
test.only (`Update Profile Information for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);

const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.ValidLogin(data.username, data.password);
await page.getByRole('link', {name:'Please complete your Provider'}).click();

// 1. Complete Provider Details //
await page.locator('span.k-treeview-leaf-text:has-text("Provider Details")').click();
await page.locator('#TaxID').fill('123-12-8569');//Update SSN

await page.locator('label:has-text("Legal Entity Type")') // Open the "Legal Entity Type" dropdown
  .locator('..') // move to parent container
  .locator('.k-dropdownlist') // target the dropdown trigger
  .click();
await page.locator('#LegalEntityTypeID-list').waitFor({ state: 'visible' }); // Wait for the dropdown list to be visible


const corporationOption = page.locator('#LegalEntityTypeID-list .k-list-item', { hasText: 'Corporation' }); // Select the desired option
await expect(corporationOption).toBeVisible();
await expect(corporationOption).toBeEnabled();
await corporationOption.scrollIntoViewIfNeeded();
await corporationOption.click();

await page.getByRole('textbox', { name: 'Street 1' }).fill('Park Avenue, St Poll Road') //Fill Address 1
await page.getByRole('textbox', { name: 'Street 2' }).fill('Near Cross Road') //Fill Address 2
await page.getByRole('textbox', { name: 'City' }).fill('Adona') //Fill City
await page.waitForTimeout(1000);
await expect(page.getByRole('textbox', { name: 'Zip Code' })).toBeVisible(); // Wait until the Zip Code textbox is visible
await page.getByRole('textbox', { name: 'Zip Code' }).fill('72001-1234'); // Fill Zip Code
await page.locator('#MainAddress_State_label') // Open the Main Address State dropdown
  .locator('..')
  .locator('.k-dropdownlist')
  .click();

await page.locator('#MainAddress_State-list').waitFor({ state: 'visible' }); // Wait for the dropdown list container to be visible

const arOption = page.locator('#MainAddress_State-list .k-list-item', { hasText: 'AR' }); // Update State and Locate the "AR" option
await expect(arOption).toBeVisible({ timeout: 10000 }); // Wait for the option to be visible and enabled
await expect(arOption).toBeEnabled();
await arOption.scrollIntoViewIfNeeded(); // Scroll into view and click
await arOption.click();

await page.locator('#MainAddress_fgCityStateZip').getByText('-- County --').click(); // Open the County dropdown
await page.waitForTimeout(1000);
await page.locator('#MainAddress_CountyNameID-list').waitFor({ state: 'visible' }); // Wait for the dropdown list to appear

const searchBox = page.getByRole('searchbox'); // Wait for the searchbox to be visible and stable
await expect(searchBox).toBeVisible({ timeout: 10000 });
await expect(searchBox).toBeEnabled();

await searchBox.fill('Perry'); // Fill the search term and allow filtering
await page.waitForTimeout(1000); // Let filtering complete

const listItems = page.locator('#MainAddress_CountyNameID-list .k-list-item'); // Wait for at least one visible item in the list
await expect(listItems.first()).toBeVisible({ timeout: 50000 });

const countyOption = listItems.filter({ hasText: 'Perry' }); // Find and click the "Perry" option
await expect(countyOption).toBeVisible({ timeout: 10000 });
await countyOption.click();

await page.getByRole('combobox', { name: 'Primary Phone Number Type' }).locator('span').nth(1).click(); // Click the combobox to open the dropdown

await page.waitForTimeout(1000); // waits for 1 second // Wait for dropdown options to appear

await page.getByRole('option', { name: 'Cell Phone' }).click(); // Select the desired option from the dropdown

await page.getByRole('textbox', { name: 'Primary Phone Number' }).click(); // Click the textbox to focus

await page.getByRole('textbox', { name: 'Primary Phone Number' }).fill('(141) 125-6369'); // Fill in the phone number

await page.locator('#ProviderPhoneNumber_panelAddress').getByText('-- Select --').click(); // Click the dropdown to open the options

await page.waitForTimeout(1000); // waits for 1 second // Wait for the dropdown options to appear

await page.getByRole('option', { name: 'Landline' }).click(); // Select the desired option from the dropdown

await page.getByRole('textbox', { name: 'Alternate Phone Number' }).click(); // Click the textbox to focus

await page.getByRole('textbox', { name: 'Alternate Phone Number' }).fill('(858) 636-9631_'); // Fill in the alternate phone number

await page.getByRole('button', { name: 'Continue' }).waitFor({ state: 'visible' }); //Click on the contine button    
await page.getByRole('button', { name: 'Continue' }).click();




// 2. Update Point of Contat Details

await page.locator('a:has-text("Add POC Detail")').click();

await page.getByRole('combobox', { name: 'Contact Type' }).click(); // Open the dropdown

await page.locator('#ContactTypeID_listbox').waitFor({ state: 'visible' }); // Wait for the dropdown list to appear

await page.locator('#ContactTypeID_listbox .k-list-item', { hasText: 'Executive Director' }).click(); // Select the desired option
await page.locator('[name="Person.FirstName"]').fill('Sheena');
await page.locator('[name="Person.LastName"]').fill('Mathew');

const dobInput = page.locator('#Person_DateOfBirth'); // or 'input[name="Person.DateOfBirth"]' // Locate the real <input> inside the datepicker
await expect(dobInput).toBeVisible(); // Wait until it’s ready
await dobInput.type('01/02/1990', { delay: 100 }); // Fill with the correct format your app expects (likely MM/DD/YYYY)
await dobInput.press('Tab');// Commit the value

await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();

await page.getByRole('link', { name: 'Continue' }).waitFor({ state: 'visible' });
page.getByRole('link', { name: 'Continue' }).click();

// 3. Get the first Background Check ID link and click it - Update all the mandatory details and submit the entry
await page.locator('#gridCurrentBackgroundCheckforProviderandPOC td[role="gridcell"] a').first().click();
await page.getByRole('link', { name: 'Add Criminal Background Check' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Add Criminal Background Check' }).click();

//Sample Date Code
const monthNumber = '01';
const date = '15';
const year = '2025';

// open the calendar reliably
await page.getByRole('button', { name: 'select' }).nth(0).click();
// pick year
await page.getByRole('button', { name: /2025/ }).click();
// pick month (example: January → "Jan")
await page.getByRole('link', { name: 'Jan' }).click();
// pick day
await page.getByRole('link', { name: date }).click();
// open the calendar reliably
await page.getByRole('button', { name: 'select' }).nth(1).click();
// pick year
await page.getByRole('button', { name: /2025/ }).click();
// pick month (example: January → "Jan")
await page.getByRole('link', { name: 'Jan' }).click();
// pick day
await page.getByRole('link', { name: date }).click();

// const monthNumber = '01';
// const date = '15';
// const year = '2025';

// await page.getByRole('button', { name: 'select' }).nth(0).click(); // open the calendar reliably
// await page.getByRole('button', { name: /2025/ }).click(); // pick year
// await page.getByRole('link', { name: 'Jan' }).click();// pick month (example: January → "Jan")
// await page.getByRole('link', { name: date }).click(); // pick date
// await page.getByRole('button', { name: 'select' }).nth(1).click(); // open the calendar reliably
// await page.getByRole('button', { name: /2025/ }).click(); // pick year
// await page.getByRole('link', { name: 'Jan' }).click(); // pick month (example: January → "Jan")
// await page.getByRole('link', { name: date }).click(); // pick date

await page.locator('#Documents').setInputFiles('../TestData/CBC_Doc.docx'); //Upload the Criminal Background check file
await expect(page.locator('text=Uploaded Date')).toBeVisible();  // Optionally wait for any upload completion indicator
await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();
await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).click();

await page.locator('#Documents').setInputFiles('../TestData/CBN_Doc.docx'); // Set the file to upload //Upload CAN Authorization document
await expect(page.locator('text=Uploaded Date')).toBeVisible();   // Optionally wait for any upload completion indicator
await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();
await page.getByRole('button', { name: 'Submit' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Submit' }).click();
await page.waitForTimeout(1000);

await page.getByRole('link', { name: 'Back to Background Check' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check' }).click();
await page.waitForTimeout(1000) //Submitted Background check applicaton for first user


const grid = page.locator('#gridCurrentBackgroundCheckforProviderandPOC'); // Wait for the grid to be ready
await expect(grid).toBeVisible(); //await page.waitForTimeout(1000)

await grid.locator('tbody tr').nth(1).locator('td:first-child a').click(); // Click Background Check ID in the 2nd row (index 1)
await page.waitForTimeout(1000)
await page.getByRole('link', { name: 'Add Criminal Background Check' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Add Criminal Background Check' }).click();
//await page.waitForTimeout(2000);

//Sample Date Code
const monthNumber1 = '01';
const date1 = '18';
const year1 = '2025';

// open the calendar reliably
await page.getByRole('button', { name: 'select' }).nth(0).click();
// pick year
await page.getByRole('button', { name: /2025/ }).click();
// pick month (example: January → "Jan")
await page.getByRole('link', { name: 'Jan' }).click();
// pick day
await page.getByRole('link', { name: date }).click();
// open the calendar reliably
await page.getByRole('button', { name: 'select' }).nth(1).click();
// pick year
await page.getByRole('button', { name: /2025/ }).click();
// pick month (example: January → "Jan")
await page.getByRole('link', { name: 'Jan' }).click();
// pick day
await page.getByRole('link', { name: date1 }).click();

// const monthNumber1 = '01';
// const date1 = '15';
// const date2 = '16';
// const year1 = '2025';

// await page.getByRole('button', { name: 'select' }).nth(0).click(); // open the calendar reliably
// await page.getByRole('button', { name: /2025/ }).waitFor({ state: 'visible' });// pick year
// await page.getByRole('button', { name: /2025/ }).click();
// await page.getByRole('link', { name: 'Jan' }).click(); // pick month (example: January → "Jan")
// await page.getByRole('link', { name: date1 }).waitFor({ state: 'visible' }); // pick date
// await page.getByRole('link', { name: date1 }).click();

// await page.getByRole('button', { name: 'select' }).nth(1).click(); // open the calendar reliably
// await page.getByRole('button', { name: /2025/ }).waitFor({ state: 'visible' }); // pick year
// await page.waitForTimeout(500); // small pause for animation
// await page.getByRole('button', { name: /2025/ }).click();

// await page.getByRole('link', { name: 'Jan' }).click(); // pick month (example: January → "Jan")

// await page.getByRole('link', { name: date2 }).waitFor({ state: 'visible' }); // pick date
// await page.waitForTimeout(500); // small pause for animation
// await page.getByRole('link', { name: date2 }).click();

await page.locator('#Documents').setInputFiles('../TestData/CBC_Doc.docx'); // Upload the Criminal Background check file
await expect(page.locator('text=Uploaded Date')).toBeVisible();  // Optionally wait for any upload completion indicator
await page.getByRole('button', { name: 'Save' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Save' }).click();
//await page.waitForTimeout(1000);
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();
await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Upload CA/N Authorization Document' }).click();

await page.waitForTimeout(2000); 
await page.locator('#Documents').setInputFiles('../TestData/CBN_Doc.docx'); // Set the file to upload //Upload CAN Authorization document
//await expect(page.locator('text=Uploaded Date')).toBeVisible();   // Optionally wait for any upload completion indicator
await page.getByRole('button', { name: 'Save' }).click();
await page.waitForLoadState('networkidle');
await page.getByRole('link', { name: 'Back to Background Check Details' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check Details' }).click();
await page.getByRole('button', { name: 'Submit' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Submit' }).click(); //Submitted Background check applicaton for first user
//await page.waitForTimeout(1000)
await page.getByRole('link', { name: 'Back to Background Check' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Back to Background Check' }).click(); 
//wait page.waitForTimeout(500)


//4. Account Details - When selected the No option  
await page.getByRole('link', { name: 'Continue' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Continue' }).click();
await page.waitForTimeout(1000); 
await page.getByRole('radio', { name: 'No' }).check();
await page.waitForTimeout(2000); 

//5. Provider Documents - Upload the Licensing Application Attachment
await page.getByRole('link', { name: 'Provider Documents' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Provider Documents' }).click();

await page.locator('button:has-text("[Pending]")').nth(0).click();  // first one
await page.setInputFiles('input[type="file"]', '../TestData/LicensingApplicationAttachment1.docx');

await page.getByRole('button', { name: 'Upload' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Upload' }).click();

await page.waitForTimeout(1000);
await page.locator('button:has-text("[Pending]")').nth(0).click();  // second one
await page.waitForTimeout(1000);
await page.locator('input[type="file"]').nth(1).setInputFiles('../TestData/LicensingApplicationAttachment1.docx');
await page.getByRole('button', { name: 'Upload' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Upload' }).click();
await page.waitForTimeout(1000);
await page.getByRole('link', { name: 'Continue' }).waitFor({ state: 'visible' });
await page.getByRole('link', { name: 'Continue' }).click();

//6. Acknowledgement - Click on the checkbox and then click on the continue button

await page.locator('#Questions_0__IsSelected_2').check();
await page.locator('#Questions_1__IsSelected_2').check();
await page.locator('#Questions_2__IsSelected_2').check();
await page.locator('#Questions_3__IsSelected_2').check();
await page.locator('#Questions_4__IsSelected_2').check();
await page.locator('#Questions_5__IsSelected_2').check();

await page.getByRole('button', { name: 'Continue' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Continue' }).click();


//7. Summary page

await page.locator('#Signature_Certify').check();

await page.getByLabel("Provider's Signature").fill('PP');

await page.getByRole('button', { name: 'Submit' }).waitFor({ state: 'visible' });
await page.getByRole('button', { name: 'Submit' }).click();

await page.pause();




});
}