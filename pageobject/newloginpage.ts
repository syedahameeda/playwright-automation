import {Page} from "@playwright/test";
export default class newloginpage{

    constructor(public page:Page){
    }
    async navigate(url:string){
        await this.page.goto(url);
    }
    async login(email:string,password:string){
        //await this.page.getByRole('textbox',{ name: 'Email Address'}).fill('email');
        await this.page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address').fill(email);
        await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
    }
    async submit(){
         await this.page.getByRole('button', { name: 'Login' }).click();
    }







}