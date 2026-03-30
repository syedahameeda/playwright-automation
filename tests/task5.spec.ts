
import { test , expect} from "@playwright/test";
import Registerpage from "../pageobject/registerpage";
import registerdata5 from "../testdata/registerdata5.json";


registerdata5.forEach((data) => {
  const { url, firstname, lastname, email, mobno, pwd, cpwd } = data;

  test(`registertest - ${firstname}`, async ({ page }) => {
    const register = new Registerpage(page);

    await register.navigate(url);
    await register.enterdata(firstname, lastname, email, mobno, pwd, cpwd);
    await expect(page).toHaveURL('https://ecommerce-playground.lambdatest.io/index.php?route=account/success');
  });
});



















