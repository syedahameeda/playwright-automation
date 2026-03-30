import { test, expect } from "@playwright/test";

test('task3', async ({ page }) => {
    await page.goto('https://demoqa.com/text-box');
    await expect(page).toHaveURL('https://demoqa.com/text-box');

    await page.goto('https://demoqa.com/automation-practice-form');
    await expect(page).toHaveURL('https://demoqa.com/automation-practice-form');

    await page.goto('https://demoqa.com/select-menu');
    await expect(page.getByText('Multiselect drop down')).toBeVisible();
    



});