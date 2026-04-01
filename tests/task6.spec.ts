
import { test, expect } from "@playwright/test";
import negative  from '../pageobject/negative';
import practicetestdata from '../testdata/practicetestdata.json';

test("Assignment 6: Negative – Border validation on required fields", async ({ page }) => {
 
  const practiceForm = new negative(page);
 
  await practiceForm.navigate(practicetestdata.url);
 
  // Submit without filling anything
  await practiceForm.submitBtn.click();
 
  // Verify red borders (required validation)
  await practiceForm.expectBorderError(practiceForm.firstNameInput);
  await practiceForm.expectBorderError(practiceForm.lastNameInput);
 // await practiceForm.expectBorderError(practiceForm.userEmailInput);
  await practiceForm.expectBorderError(practiceForm.mobileInput);
 
  // Modal should NOT appear
  await expect(page.getByText(practicetestdata.assertion)).not.toBeVisible();
});



































































// import negative  from '../pageobject/negative';
// 

// test('page object model',async({page})=>{
//     const form = new negative(page);
//     const {url} =  practicetestdata ;
//     await form.navigate(url);
//     await form.expectBorderError(practicetestdata.bordercolor);
//     // await form.submitForm();
//     // await form.verifyFormSubmitted()
// });