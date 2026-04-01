import { expect,test , chromium} from '@playwright/test';
import ctgry from '../pageobject/ctgry';
import newloginpage from '../pageobject/newloginpage';
import automationdata from '../testdata/automationdata.json';

test.describe.parallel('Category Tests', () => {

test('Category test', async ({page}) => {
  
  const{url,email,password} = automationdata[0];
  
  

  
      const categorypage = new ctgry(page);
      const lpage1 = new newloginpage(page);

      await lpage1.navigate(url);
            await lpage1.login(email, password);
            await lpage1.submit();
            await expect(page).toHaveURL('https://automationexercise.com/');
  //await categorypage.closeAd();
  await categorypage.verifyCategoriesVisible();

  await categorypage.clickWomen();
  await categorypage.verifyWomenDropdown();

  await categorypage.clickMen();
  await categorypage.verifyWomenHidden();
  await categorypage.verifyMenDropdown();
 
});




test('Category test2', async ({page}) => {
  
  const{url,email,password} = automationdata[1];
 

  
  
      const categorypage2 = new ctgry(page);
       const lpage2 = new newloginpage(page);

       await lpage2.navigate(url);
      await lpage2.login(email, password);
      await lpage2.submit();
      await expect(page).toHaveURL('https://automationexercise.com/');


      
 // await categorypage2.closeAd();

  await categorypage2.verifyCategoriesVisible();

  await categorypage2.clickWomen();
  await categorypage2.verifyWomenDropdown();

  await categorypage2.clickMen();
  await categorypage2.verifyWomenHidden();
  await categorypage2.verifyMenDropdown();
   
  });

});
