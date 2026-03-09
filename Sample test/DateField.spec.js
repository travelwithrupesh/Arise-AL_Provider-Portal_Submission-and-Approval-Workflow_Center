import { test, expect } from '@playwright/test';
import { log } from 'console';
import { request } from 'http';
import { json } from 'stream/consumers';
//const {LoginPage} = require('../PageObjects/LoginPage.js');
const {POManager} =require ('../PageObjects/POManager')
const dataset = JSON.parse(JSON.stringify(require ("../TestData/LoginDetails.json")));



for (const data of dataset)
{
test (`Update Profile Information for ${data.username}`, async ({page}) => {
const poManager = new POManager(page);

const loginPage = poManager.getLoginPage();
await loginPage.goto();
await loginPage.Validlogin(data.username, data.password);
await page.getByRole('link', {name:'Please complete your Provider'}).click();

// 1. Complete Provider Details
await page.locator('span.k-treeview-leaf-text:has-text("Provider Details")').click();

await page.locator('span.k-treeview-leaf-text:has-text("Background check")').click();
await page.waitForTimeout(2000)
await page.getByRole('link', { name: 'BC000748' }).click();
await page.getByRole('link', { name: 'Add Criminal Background Check' }).click();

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





await page.pause();

});
}