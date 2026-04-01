
import { test, expect, chromium } from '@playwright/test';
import newloginpage from "../pageobject/newloginpage";
import automationdata from "../testdata/automationdata.json";
import addtocart from "../pageobject/addtocart";
import checkout from "../pageobject/checkout";
import placeorder from "../pageobject/placeorder";
import payment from "../pageobject/payment";
import ctgry from '../pageobject/ctgry';

test.describe('Category Tests', () => {

    test('test', async ({page}) => {
        const { url, email, password, name, num, cv, mon, yr } = automationdata[0];
        

        

        const lpage1 = new newloginpage(page);
        const cpage1 = new addtocart(page);
        const checkpage1 = new checkout(page);
        const ppage1 = new placeorder(page);
        const paymentpage1 = new payment(page);


        await lpage1.navigate(url);
        await lpage1.login(email, password);
        await lpage1.submit();
        await expect(page).toHaveURL('https://automationexercise.com/');

        await cpage1.product();
        await checkpage1.checkout();
        await ppage1.placeorder();
        await paymentpage1.payment(name, num, cv, mon, yr);
        await paymentpage1.place()

       


    });

    test('Category test2', async ({page}) => {
        const browser = await chromium.launch({ headless: false });
        const { url, email, password } = automationdata[1];



        
        const categorypage2 = new ctgry(page);
        const lpage2 = new newloginpage(page);

        await lpage2.navigate(url);
        await lpage2.login(email, password);
        await lpage2.submit();
        

          await expect(page).toHaveURL('https://automationexercise.com/');


        await categorypage2.closeAd();

        await categorypage2.verifyCategoriesVisible();

        await categorypage2.clickWomen();
        await categorypage2.verifyWomenDropdown();

        await categorypage2.clickMen();
        await categorypage2.verifyWomenHidden();
        await categorypage2.verifyMenDropdown();
        
        
    });


});