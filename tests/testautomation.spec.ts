import { test, expect, chromium } from '@playwright/test';
import newloginpage from "../pageobject/newloginpage";
import automationdata from "../testdata/automationdata.json";
import addtocart from "../pageobject/addtocart";
import checkout from "../pageobject/checkout";
import placeorder from "../pageobject/placeorder";
import payment from "../pageobject/payment";


test('test', async () => {

  const { url, email, password,name,num,cv,mon,yr } = automationdata[0];
  const browser = await chromium.launch({ headless: false });

  await Promise.all([

    (async () => {
      const context1 = await browser.newContext();
      const page1 = await context1.newPage();

      const lpage1 = new newloginpage(page1);
      const cpage1 = new addtocart(page1);
      const checkpage1 = new checkout(page1);
      const ppage1 = new placeorder(page1);
      const paymentpage1 = new payment(page1);


      await lpage1.navigate(url);
      await lpage1.login(email, password);
      await lpage1.submit();
      await expect(page1).toHaveURL('https://automationexercise.com/');

      await cpage1.product();
      await checkpage1.checkout();
      await ppage1.placeorder();
      await paymentpage1.payment(name,num,cv,mon,yr);
      await paymentpage1.place()

      await context1.close();
    })(),
    (async () => {
      const context2 = await browser.newContext();
      const page2 = await context2.newPage();

      const lpage2 = new newloginpage(page2);
      const cpage2 = new addtocart(page2);
      const checkpage2 = new checkout(page2);
      const ppage2 = new placeorder(page2);
      const paymentpage2 = new payment(page2);

      await lpage2.navigate(url);
      await lpage2.login(email, password);
      await lpage2.submit();
      await expect(page2).toHaveURL('https://automationexercise.com/');

      await cpage2.product();
      await checkpage2.checkout();
      await ppage2.placeorder();
      await paymentpage2.payment(name,num,cv,mon,yr);
      await paymentpage2.place()


      await context2.close();
    })()

  ]);

  await browser.close();
});






































































































































// import { test, expect, chromium } from '@playwright/test';
// import newloginpage from "../pageobject/newloginpage";
// import automationdata from "../testdata/automationdata.json";
// import addtocart from"../pageobject/addtocart";
// import automationloginurl from "../testdata/automationloginurl.json";
// import checkout from "../pageobject/checkout";
// import placeorder from "../pageobject/placeorder";


// test('test', async () => {
//     const browser = await chromium.launch();
//     await Promise.all([
    
//    const context1 = await browser.newContext();
//    const page1 = await context1.newPage();

//   // ✅ User 2 context
// //   const context2 = await browser.newContext();
// //   const page2 = await context2.newPage();


//     const lpage1 = new newloginpage(page1);
//     const cpage1 = new addtocart(page1);
//     const checkpage1 = new checkout(page1);
//     const ppage1 = new placeorder(page1);


//     const context2 = await browser.newContext();
//   const page2 = await context2.newPage();

//     const lpage2 = new newloginpage(page2);
//     const cpage2 = new addtocart(page2);
//     const checkpage2 = new checkout(page2);
//     const ppage2 = new placeorder(page2);


//     const{url,email,password} = automationdata;

//      await lpage1.navigate(url);
//         await lpage1.login(email,password);
//         await lpage1.submit();
//       await expect(page1).toHaveURL('https://automationexercise.com/');
//         await cpage1.product();
//         await checkpage1.checkout();
//         await ppage1.placeorder();
//         await context1.close();
        

       

        
//      await lpage2.navigate(url);
//         await lpage2.login(email,password);
//         await lpage2.submit();
//       await expect(page2).toHaveURL('https://automationexercise.com/');
//         await cpage2.product();
//         await checkpage2.checkout();
//         await ppage2.placeorder();
 
        
//         await context2.close();

//         await browser.close();
    
//         });


































// // import { test, expect, chromium } from '@playwright/test';
// // import newloginpage from "../pageobject/newloginpage";
// // import automationdata from "../testdata/automationdata.json";
// // import addtocart from "../pageobject/addtocart";
// // import checkout from "../pageobject/checkout";
// // import placeorder from "../pageobject/placeorder";

// // test('test', async () => {

// //   const { url, email, password } = automationdata;
  
// //   const browser = await chromium.launch();

// //   await Promise.all([

// //     (async () => {
// //       const context1 = await browser.newContext();
// //       const page1 = await context1.newPage();

// //       const lpage1 = new newloginpage(page1);
// //       const cpage1 = new addtocart(page1);
// //       const checkpage1 = new checkout(page1);
// //       const ppage1 = new placeorder(page1);

// //       await lpage1.navigate(url);
// //       await lpage1.login(email, password);
// //       await lpage1.submit();
// //       await expect(page1).toHaveURL('https://automationexercise.com/');

// //       await cpage1.product();
// //       await checkpage1.checkout();
// //       await ppage1.placeorder();

// //       await context1.close();
// //     })(),
  

// //  const { url, email, password } = automationdata;
    
// //     (async () => {
// //       const context2 = await browser.newContext();
// //       const page2 = await context2.newPage();

// //       const lpage2 = new newloginpage(page2);
// //       const cpage2 = new addtocart(page2);
// //       const checkpage2 = new checkout(page2);
// //       const ppage2 = new placeorder(page2);

// //       await lpage2.navigate(url);
// //       await lpage2.login(email, password);
// //       await lpage2.submit();
// //       await expect(page2).toHaveURL('https://automationexercise.com/');

// //       await cpage2.product();
// //       await checkpage2.checkout();
// //       await ppage2.placeorder();

// //       await context2.close();
  
// //     })()

// //   ]);
  

// //   await browser.close();
// // });







































// // import { test, expect, chromium } from '@playwright/test';
// // import newloginpage from "../pageobject/newloginpage";
// // import automationdata from "../testdata/automationdata.json";
// // import addtocart from"../pageobject/addtocart";
// // import automationloginurl from "../testdata/automationloginurl.json";
// // import checkout from "../pageobject/checkout";
// // import placeorder from "../pageobject/placeorder";


// // test('test', async () => {
// //     const browser = await chromium.launch();
// //     await Promise.all([
    
// // const context1 = await browser.newContext();
// //   const page1 = await context1.newPage();

// //   // ✅ User 2 context
// // //   const context2 = await browser.newContext();
// // //   const page2 = await context2.newPage();


// //     const lpage1 = new newloginpage(page1);
// //     const cpage1 = new addtocart(page1);
// //     const checkpage1 = new checkout(page1);
// //     const ppage1 = new placeorder(page1);


// //     const context2 = await browser.newContext();
// //   const page2 = await context2.newPage();

// //     const lpage2 = new newloginpage(page2);
// //     const cpage2 = new addtocart(page2);
// //     const checkpage2 = new checkout(page2);
// //     const ppage2 = new placeorder(page2);


// //     const{url,email,password} = automationdata;

// //      await lpage1.navigate(url);
// //         await lpage1.login(email,password);
// //         await lpage1.submit();
// //       await expect(page1).toHaveURL('https://automationexercise.com/');
// //         await cpage1.product();
// //         await checkpage1.checkout();
// //         await ppage1.placeorder();
// //         await context1.close();
        

       

        
// //      await lpage2.navigate(url);
// //         await lpage2.login(email,password);
// //         await lpage2.submit();
// //       await expect(page2).toHaveURL('https://automationexercise.com/');
// //         await cpage2.product();
// //         await checkpage2.checkout();
// //         await ppage2.placeorder();
 
        
// //         await context2.close();

// //         await browser.close();
    
// //         });













































// //   await page.getByRole('link', { name: ' Signup / Login' }).click();
// //   await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').click();
// //   await page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill('syedahameeda08@gmail.com');
// //   await page.getByRole('textbox', { name: 'Password' }).click();
// //   await page.getByRole('textbox', { name: 'Password' }).fill('Asdf0987');
// //   await page.getByRole('button', { name: 'Login' }).click();
// //   await page.getByRole('link', { name: ' Products' }).click();
// //   await page.locator('div:nth-child(11) > .product-image-wrapper > .single-products > .product-overlay > .overlay-content > .btn').click();
// //   await page.getByRole('link', { name: 'View Cart' }).click();
// //   await page.getByText('Proceed To Checkout').click();
// //   await page.getByRole('link', { name: 'Place Order' }).click();
