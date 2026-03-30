import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');
  
  await page.getByRole('textbox', { name: 'First Name' }).fill('syeda');
  
  await page.getByRole('textbox', { name: 'Last Name' }).fill('hameeda');
  
  await page.getByRole('textbox', { name: 'name@example.com' }).fill('syedabi@emmes.com');
  await page.getByRole('radio', { name: 'Female' }).check();
   await page.getByRole('textbox', { name: 'Mobile Number' }).fill('8970554984');
  await page.locator('div').filter({ hasText: /^Reading$/ }).click();
  await page.locator('#state svg').click();
  await page.getByRole('option', { name: 'Haryana' }).click();
  await page.locator('#city svg').click();
  await page.getByRole('option', { name: 'Panipat' }).click();
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect (page.getByText('Thanks for submitting the form')).toBeVisible();
  await expect(page.getByRole('cell', { name: 'syeda hameeda' })).toBeVisible();
});
