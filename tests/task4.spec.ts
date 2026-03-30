import {expect, test} from "@playwright/test";
import Registerpage from "../pageobject/registerpage";
import Loginpage from "../pageobject/loginpage";
import registerdata4 from "../testdata/registerdata4.json";
import logindata from "../testdata/logindata.json";

test('registerpage', async  ({page,baseURL}) =>{
    const register = new Registerpage(page);
const {url,firstname,lastname,email,mobno,pwd,cpwd} = registerdata4
await register.navigate(url);
await register.enterdata(firstname,lastname,email,mobno,pwd,cpwd);
await expect(page).toHaveURL('https://ecommerce-playground.lambdatest.io/index.php?route=account/success');
});
test('loginpage', async ({page}) =>{
    const login = new Loginpage(page);
    const {url,username,password} = logindata
    await login.navigate(url);
    await login.login(username,password);



await expect(page).toHaveURL('https://ecommerce-playground.lambdatest.io/index.php?route=account/account');
});