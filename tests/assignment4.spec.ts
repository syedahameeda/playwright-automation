import {test, expect} from '@playwright/test';
import { PracticeFormPage } from '../pageobject/practiceform';
import practicetestdata from '../testdata/practicetestdata.json';
 
 
test('page object model',async({page})=>{
    const form = new PracticeFormPage(page);
    await form.navigate();
    await form.fillForm(practicetestdata);
    await form.submitForm();
    await form.verifyFormSubmitted();
});