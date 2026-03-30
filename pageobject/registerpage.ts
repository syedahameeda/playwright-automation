import {Page} from "@playwright/test";
export default class Registerpage{

    constructor(public page:Page){
    }
    async navigate(url:string){
        await this.page.goto(url);
    }
    async firstname(firstname:string){
        await this.page.getByRole('textbox', { name: 'First Name*' }).fill(firstname);
    
}
async lastname(lastname:string){
 await this.page.getByRole('textbox', { name: 'Last Name*' }).fill(lastname);

}
async email(email:string){
    await this.page.getByRole('textbox', { name: 'E-Mail*' }).fill(email);
    
}

async mobno(mobno:string){
     await this.page.getByRole('textbox', { name: 'Telephone*' }).fill(mobno);
    
}
async pwd(pwd:string){
    await this.page.getByRole('textbox', { name: 'Password*' }).fill(pwd);
}
async cpwd(cpwd:string){
    await this.page.getByRole('textbox', { name: 'Password Confirm*' }).fill(cpwd);
    
}
async subs(){
    await this.page.getByText('No', { exact: true }).isChecked();
}

async pcb(){
    await this.page.getByText('I have read and agree to the').click();

}
async cbutton(){
    await this.page.getByRole('button', { name: 'Continue' }).click();
}
async enterdata(firstname:string,lastname:string,email:string,mobno:string,pwd:string,cpwd:string,){
    await this.firstname(firstname);
    await this.lastname(lastname);
    await this.email(email);
    await this.mobno(mobno);
    await this.pwd(pwd);
    await this.cpwd(cpwd);
    await this.subs();
    await this.pcb();
    await this.cbutton();
}};













//test('test', async ({ page }) => {
//   await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/login');
//   await page.getByRole('link', { name: ' Register' }).click();
//   await page.goto('https://ecommerce-playground.lambdatest.io/index.php?route=account/register');
//   await page.getByRole('textbox', { name: 'First Name*' }).click();
//   await page.getByRole('textbox', { name: 'Last Name*' }).click();
//   await page.getByRole('textbox', { name: 'E-Mail*' }).click();
//   await page.getByRole('textbox', { name: 'Telephone*' }).click();
//   await page.getByRole('textbox', { name: 'Password*' }).click();
//   await page.getByRole('textbox', { name: 'Password Confirm*' }).click();
//   await page.getByText('No', { exact: true }).click();
//   await page.getByText('I have read and agree to the').click();
//   await page.getByRole('button', { name: 'Continue' }).click();
// })