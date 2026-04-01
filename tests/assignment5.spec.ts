import { test, expect} from '@playwright/test';
import formddt from '../testdata/formddt.json';
import { PracticeFormPage } from '../pageobject/practiceform';
 
test.describe('Data Driven Testing',()=>{
    formddt.forEach((data, index)=>{
        test(`dataset ${index + 1}`,async({ page })=>{
            //await page.goto('https://demoqa.com/automation-practice-form');
            // await page.getByRole('textbox', { name: 'First Name' }).click();
            // await page.getByRole('textbox', { name: 'First Name' }).fill(data.firstName);
            // await page.getByRole('textbox', { name: 'Last Name' }).click();
            // await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lastName);
            // await page.getByRole('textbox', { name: 'name@example.com' }).click();
            // await page.getByRole('textbox', { name: 'name@example.com' }).fill(data.email);
            // if(data.gender === 'Male'){
            //     await page.getByRole('radio', { name: 'Male', exact: true }).check();
            // }else if(data.gender === 'Female'){
            //     await page.getByRole('radio', { name: 'Female' }).check();
            // }else{
            //     await page.getByRole('radio', { name: 'Other' }).check();
            // }
            // await page.getByRole('textbox', { name: 'Mobile Number' }).click();
            // await page.getByRole('textbox', { name: 'Mobile Number' }).fill(data.mobile);
            // await page.getByRole('button', { name: 'Submit' }).click();
            // await expect(page.getByText('Thanks for submitting the form')).toBeVisible();
 
            const form = new PracticeFormPage(page);
            await form.navigate();
            await form.fillForm(data);
            await form.submitForm();
            await form.verifyFormSubmitted();
        });
    });
});